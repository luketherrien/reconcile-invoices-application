import { Order, Transaction, Match, MatcherOptions, Method, Status } from '../types';
import { MatcherService } from './matcher-service';
import { isBlocked, getTransactionId } from './matcher-utility';

export abstract class AbstractMatcher implements MatcherService {
  protected abstract method: Method;

  async matchOrders(
    orders: Order[],
    transactions: Transaction[],
    matcherOptions: MatcherOptions = {}
  ): Promise<Match[]> {
    const { blockListEntries = [] } = matcherOptions;
    const matches: Match[] = [];

    for (const order of orders) {
      const availableTransactions = transactions.filter((transaction) => {
        const transactionId = getTransactionId(transaction);
        return !isBlocked(order.orderId, transactionId, blockListEntries);
      });

      const result = this.match(order, availableTransactions, matcherOptions);

      matches.push({
        order,
        transactions: result.transactions,
        confidence: result.confidence,
        status: Status.PendingReview,
        method: this.method,
      });
    }

    return matches;
  }

  protected abstract match(
    order: Order,
    transactions: Transaction[],
    matcherOptions: MatcherOptions
  ): { transactions: Transaction[]; confidence: number };
}
