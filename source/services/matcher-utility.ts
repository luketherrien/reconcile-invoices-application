import { BlockListEntry, Transaction } from '../types';

export function isBlocked(
  orderId: string,
  transactionId: string,
  blockListEntries: BlockListEntry[]
): boolean {
  return blockListEntries.some(
    (entry) => entry.orderId === orderId && entry.transactionId === transactionId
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
