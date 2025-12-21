import { Status } from './status';

export interface ReviewStateEntry {
  orderId: string;
  transactionId: string;
  status: Status;
  createdAt: Date;
}
