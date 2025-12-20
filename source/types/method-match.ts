import { Transaction } from './transaction';
import { Method } from './method';

export interface MethodMatch {
  method: Method;
  confidence: number;
  transactions: Transaction[];
}
