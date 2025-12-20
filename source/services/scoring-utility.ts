import * as fuzzball from 'fuzzball';

/**
 * Uses token_sort_ratio to score customer name similarity.
 * Tokenizes, sorts, then compares. Handles reordered words and typos.
 *
 * @param orderCustomer - Customer name from order
 * @param transactionCustomer - Customer name from transaction
 * @returns Score from 0-100 (100 = identical)
 * @example "Brian Bell" → "Bell Brian" scores ~90, "Bryan Ball" scores ~80
 */
export function scoreCustomerSimilarity(
  orderCustomer: string,
  transactionCustomer: string
): number {
  return fuzzball.token_sort_ratio(
    orderCustomer.toLowerCase(),
    transactionCustomer.toLowerCase()
  );
}

/**
 * Uses partial_ratio to score order ID similarity.
 * Finds best matching substring. Handles OCR errors and partial matches.
 *
 * @param orderId - Order ID from order
 * @param transactionOrderId - Order ID from transaction
 * @returns Score from 0-100 (100 = identical)
 * @example "18G" → "1BG" scores ~67, "18056" → "1805" scores ~80
 */
export function scoreOrderIdSimilarity(
  orderId: string,
  transactionOrderId: string
): number {
  return fuzzball.partial_ratio(
    orderId.toLowerCase(),
    transactionOrderId.toLowerCase()
  );
}

/**
 * Uses ratio (Levenshtein distance) to score item similarity.
 * Handles minor typos. Returns 0 if transaction has no item.
 *
 * @param orderItem - Item name from order
 * @param transactionItem - Item name from transaction (optional)
 * @returns Score from 0-100 (100 = identical)
 * @example "Tool A" → "Tool a" scores 100, "Tool A" → "Toolz A" scores ~86
 */
export function scoreItemSimilarity(
  orderItem: string,
  transactionItem: string | undefined
): number {
  if (!transactionItem) {
    return 0;
  }

  return fuzzball.ratio(
    orderItem.toLowerCase(),
    transactionItem.toLowerCase()
  );
}

/**
 * Scores price match with exact comparison.
 * No fuzzy matching for financial amounts. Returns 0 if transaction has no price.
 *
 * @param orderPrice - Price from order
 * @param transactionPrice - Price from transaction (optional)
 * @returns 100 if exact match, 0 otherwise
 */
export function scorePriceMatch(
  orderPrice: number,
  transactionPrice: number | undefined
): number {
  if (transactionPrice === undefined) {
    return 0;
  }

  return orderPrice === transactionPrice ? 100 : 0;
}
