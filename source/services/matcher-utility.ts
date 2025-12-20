import { BlockListEntry } from '../types';

export function isBlocked(
  orderId: string,
  transactionId: string,
  blockListEntries: BlockListEntry[]
): boolean {
  return blockListEntries.some(
    (entry) => entry.orderId === orderId && entry.transactionId === transactionId
  );
}
