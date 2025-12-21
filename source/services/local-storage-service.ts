import { Order } from '../types/order';
import { Transaction } from '../types/transaction';
import { ReviewStateEntry } from '../types/review-state-entry';
import { STORAGE_KEYS } from '../types/local-storage';
import {
  isOrderArray,
  isTransactionArray,
  isReviewStateEntryArray,
} from '../types/type-guards';

class LocalStorageService {
  public async loadOrders(): Promise<Order[]> {
    const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);

    if (stored) {
      const parsed = JSON.parse(stored);
      if (isOrderArray(parsed)) {
        return parsed;
      }
    }

    const response = await fetch('/data/orders.json');
    const orders: Order[] = await response.json();
    this.saveOrders(orders);
    return orders;
  }

  public saveOrders(orders: Order[]): void {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }

  public async loadTransactions(): Promise<Transaction[]> {
    const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);

    if (stored) {
      const parsed = JSON.parse(stored);
      if (isTransactionArray(parsed)) {
        return parsed;
      }
    }

    const response = await fetch('/data/transactions.json');
    const transactions: Transaction[] = await response.json();
    this.saveTransactions(transactions);
    return transactions;
  }

  public saveTransactions(transactions: Transaction[]): void {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }

  public loadReviewState(): ReviewStateEntry[] {
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEW_STATE);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    if (!isReviewStateEntryArray(parsed)) {
      return [];
    }

    return parsed.map((entry) => ({
      ...entry,
      createdAt:
        typeof entry.createdAt === 'string'
          ? new Date(entry.createdAt)
          : entry.createdAt,
    }));
  }

  public saveReviewState(state: ReviewStateEntry[]): void {
    localStorage.setItem(STORAGE_KEYS.REVIEW_STATE, JSON.stringify(state));
  }

  public async resetToDefaults(): Promise<void> {
    localStorage.removeItem(STORAGE_KEYS.ORDERS);
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.REVIEW_STATE);

    const [ordersResponse, transactionsResponse] = await Promise.all([
      fetch('/data/orders.json'),
      fetch('/data/transactions.json'),
    ]);

    const orders: Order[] = await ordersResponse.json();
    const transactions: Transaction[] = await transactionsResponse.json();

    this.saveOrders(orders);
    this.saveTransactions(transactions);
  }
}

export const localStorageService = new LocalStorageService();
