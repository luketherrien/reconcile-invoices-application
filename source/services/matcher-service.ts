import { Order, Transaction, Match, MatcherOptions } from '../types';

export interface MatcherService {
  matchOrders(
    orders: Order[],
    transactions: Transaction[],
    matcherOptions?: MatcherOptions
  ): Promise<Match[]>;
}
