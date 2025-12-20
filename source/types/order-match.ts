import { Order } from './order';
import { Status } from './status';
import { MethodMatch } from './method-match';

export interface OrderMatch {
  order: Order;
  groups: MethodMatch[];
  status: Status;
}
