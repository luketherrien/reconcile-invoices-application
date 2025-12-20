export interface BlockListEntry {
  orderId: string;
  transactionId: string;
  reason?: string;
  createdAt: Date;
}
