import { Order } from './order';
import { Transaction } from './transaction';
import { Status } from './status';
import { Method } from './method';

export interface Match {
  order: Order;
  transactions: Transaction[];
  confidence: number;
  status: Status;
  method: Method;
}
