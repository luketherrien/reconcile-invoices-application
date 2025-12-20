import { Transaction } from './transaction';

export interface MatchScore {
  transaction: Transaction;
  score: number;
  breakdown: {
    customer: number;
    orderId: number;
    item: number;
    price: number;
    date: number;
  };
}
