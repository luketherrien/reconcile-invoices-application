import { ReviewStateEntry, Transaction, Status } from '../types';

export function isRejected(
  orderId: string,
  transactionId: string,
  reviewStateEntries: ReviewStateEntry[]
): boolean {
  return reviewStateEntries.some(
    (entry) =>
      entry.orderId === orderId &&
      entry.transactionId === transactionId &&
      entry.status === Status.Rejected
  );
}

export function getTransactionId(
  transaction: Transaction
): string {
  const {
    orderId,
    customer,
    txnType,
  } = transaction;

  return `${orderId}:${customer}:${txnType}`;
}
