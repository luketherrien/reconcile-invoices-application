import { Order, Transaction, MatcherOptions, Method, MatchScore } from '../types';
import { AbstractMatcher } from './abstract-matcher';
import {
  WEIGHT_CUSTOMER,
  WEIGHT_ORDER_ID,
  WEIGHT_ITEM,
  WEIGHT_PRICE,
  DEFAULT_FUZZY_THRESHOLD,
} from './matcher-constants';
import {
  scoreCustomerSimilarity,
  scoreOrderIdSimilarity,
  scoreItemSimilarity,
  scorePriceMatch,
} from './scoring-utility';

export class FuzzyMatcher extends AbstractMatcher {
  protected method = Method.Fuzzy;

  protected match(
    order: Order,
    transactions: Transaction[],
    matcherOptions: MatcherOptions
  ): { transactions: Transaction[]; confidence: number } {
    const { fuzzyThreshold = DEFAULT_FUZZY_THRESHOLD } = matcherOptions;

    const scores = this.scoreTransactions(order, transactions);
    const matchedTransactions = scores
      .filter((result) => result.score >= fuzzyThreshold)
      .map((result) => result.transaction);

    return {
      transactions: matchedTransactions,
      confidence: matchedTransactions.length > 0 ? scores[0].score / 100 : 0,
    };
  }

  private scoreTransactions(
    order: Order,
    transactions: Transaction[]
  ): MatchScore[] {
    const scores: MatchScore[] = transactions.map((transaction) => {
      const customerScore = scoreCustomerSimilarity(order.customer, transaction.customer);
      const orderIdScore = scoreOrderIdSimilarity(order.orderId, transaction.orderId);
      const itemScore = scoreItemSimilarity(order.item, transaction.item);
      const priceScore = scorePriceMatch(order.price, transaction.price);

      const score =
        customerScore * WEIGHT_CUSTOMER +
        orderIdScore * WEIGHT_ORDER_ID +
        itemScore * WEIGHT_ITEM +
        priceScore * WEIGHT_PRICE;

      return {
        transaction,
        score,
        breakdown: {
          customer: customerScore,
          orderId: orderIdScore,
          item: itemScore,
          price: priceScore,
          date: 0,
        },
      };
    });

    return scores.sort((first, second) => second.score - first.score);
  }
}
