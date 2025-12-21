import { AbstractMatcher } from './abstract-matcher';
import { Order, Transaction, MatcherOptions, Method, Status } from '../types';
import { VertexPromptService } from '@/app/service/vertex-prompt-service';
import { PromptRequest } from '@/app/model/prompt-request';

const PROMPT_TEMPLATE = `You are an expert at matching orders to bank transactions for invoice reconciliation.

Your task is to analyze an order and determine which transactions (if any) correspond to that order.

# Context: Past Approved Matches

Learn from these previously approved matches to understand the patterns users accept:

{{APPROVED_EXAMPLES}}

# Order to Match

{{ORDER}}

# Candidate Transactions

{{TRANSACTIONS}}

# Instructions

1. Consider both exact matches and fuzzy matches (OCR errors, typos, transpositions)
2. Multiple transactions can match a single order (partial payments, refunds)
3. Look for patterns similar to the approved examples above
4. Consider: Order ID similarity, customer name similarity, date proximity, amount matching
5. Provide a confidence score (0.0 to 1.0) based on match quality

# Response Format

Return ONLY valid JSON (no markdown, no code blocks):

{
  "matchedTransactionIndices": [0, 2],
  "confidence": 0.85,
  "reasoning": "Brief explanation of why these transactions match"
}

If no transactions match, return empty array with low confidence:
{
  "matchedTransactionIndices": [],
  "confidence": 0.0,
  "reasoning": "No matching transactions found"
}`;

export class LLMMatcher extends AbstractMatcher {
  protected method = Method.LLM;
  private promptService = new VertexPromptService();

  protected async match(
    order: Order,
    transactions: Transaction[],
    options: MatcherOptions
  ): Promise<{ transactions: Transaction[]; confidence: number }> {
    const { reviewStateEntries = [] } = options;

    const approvedExamples = reviewStateEntries
      .filter((entry) => entry.status === Status.Approved)
      .slice(-5);

    const approvedExamplesText =
      approvedExamples.length > 0
        ? JSON.stringify(approvedExamples, null, 2)
        : 'No approved examples yet. Use your best judgment based on standard matching criteria.';

    const prompt = PROMPT_TEMPLATE
      .replace('{{APPROVED_EXAMPLES}}', approvedExamplesText)
      .replace('{{ORDER}}', JSON.stringify(order, null, 2))
      .replace('{{TRANSACTIONS}}', JSON.stringify(transactions, null, 2));

    try {
      const request = new PromptRequest(prompt);
      const response = await this.promptService.processPrompt(request);

      if (!response.success) {
        return { transactions: [], confidence: 0 };
      }

      let responseText = response.text.trim();

      if (responseText.startsWith('```json')) {
        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (responseText.startsWith('```')) {
        responseText = responseText.replace(/```\n?/g, '');
      }

      const parsed = JSON.parse(responseText);

      const matchedTransactions = (parsed.matchedTransactionIndices || [])
        .filter((i: number) => i >= 0 && i < transactions.length)
        .map((i: number) => transactions[i]);

      return {
        transactions: matchedTransactions,
        confidence: parsed.confidence || 0,
      };
    } catch (error) {
      console.error('LLM matching error:', error);
      return { transactions: [], confidence: 0 };
    }
  }
}
