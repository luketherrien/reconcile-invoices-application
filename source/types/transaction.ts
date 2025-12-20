export interface Transaction {
  customer: string;
  orderId: string;
  date: string;
  item?: string;
  price?: number;
  txnType: string;
  txnAmount: number;
}
