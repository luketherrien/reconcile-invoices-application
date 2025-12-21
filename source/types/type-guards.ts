import { Order } from './order';
import { ReviewStateEntry } from './review-state-entry';
import { Status } from './status';
import { Transaction } from './transaction';

export function isOrder(value: unknown): value is Order {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as Order).customer === 'string' &&
    typeof (value as Order).orderId === 'string' &&
    typeof (value as Order).date === 'string' &&
    typeof (value as Order).item === 'string' &&
    typeof (value as Order).price === 'number'
  );
}

export function isOrderArray(value: unknown): value is Order[] {
  return Array.isArray(value) && value.every(isOrder);
}

export function isReviewStateEntry(value: unknown): value is ReviewStateEntry {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as ReviewStateEntry).orderId === 'string' &&
    typeof (value as ReviewStateEntry).transactionId === 'string' &&
    Object.values(Status).includes((value as ReviewStateEntry).status) &&
    ((value as ReviewStateEntry).createdAt === undefined ||
      (value as ReviewStateEntry).createdAt instanceof Date ||
      typeof (value as ReviewStateEntry).createdAt === 'string')
  );
}

export function isReviewStateEntryArray(value: unknown): value is ReviewStateEntry[] {
  return Array.isArray(value) && value.every(isReviewStateEntry);
}

export function isTransaction(value: unknown): value is Transaction {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as Transaction).customer === 'string' &&
    typeof (value as Transaction).orderId === 'string' &&
    typeof (value as Transaction).date === 'string' &&
    ((value as Transaction).item === undefined ||
      typeof (value as Transaction).item === 'string') &&
    ((value as Transaction).price === undefined ||
      typeof (value as Transaction).price === 'number') &&
    typeof (value as Transaction).txnType === 'string' &&
    typeof (value as Transaction).txnAmount === 'number'
  );
}

export function isTransactionArray(value: unknown): value is Transaction[] {
  return Array.isArray(value) && value.every(isTransaction);
}
