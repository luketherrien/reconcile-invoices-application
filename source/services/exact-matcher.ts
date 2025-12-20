import { Order, Transaction, MatcherOptions, Method } from '../types';
import { AbstractMatcher } from './abstract-matcher';

export class ExactMatcher extends AbstractMatcher {
  protected method = Method.Exact;

  protected match(
    order: Order,
    transactions: Transaction[],
    matcherOptions: MatcherOptions
  ): { transactions: Transaction[]; confidence: number } {
    const matchedTransactions = transactions.filter((transaction) => {
      return (
        transaction.orderId.toLowerCase() === order.orderId.toLowerCase() &&
        transaction.customer.toLowerCase() === order.customer.toLowerCase()
      );
    });

    return {
      transactions: matchedTransactions,
      confidence: matchedTransactions.length > 0 ? 1.0 : 0,
    };
  }
}
