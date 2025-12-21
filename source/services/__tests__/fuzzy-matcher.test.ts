import { FuzzyMatcher } from '../fuzzy-matcher'
import { Method, Order, Transaction, Status } from '../../types'

describe('Fuzzy Matcher', () => {
  const matcher = new FuzzyMatcher()

  const orders: Order[] = [
    { customer: 'Alex Abel', orderId: '18G', date: '2023-07-11', item: 'Tool A', price: 1.23 },
    { customer: 'Brian Bell', orderId: '20S', date: '2023-08-08', item: 'Toy B', price: 3.21 },
  ]

  const transactions: Transaction[] = [
    { customer: 'Alexis Abe', orderId: '1BG', date: '2023-07-12', item: 'Tool A', price: 1.23, txnType: 'payment', txnAmount: 1.23 },
    { customer: 'Brian Ball', orderId: 'ZOS', date: '2023-08-11', item: 'Toy B', price: 3.21, txnType: 'payment-1', txnAmount: 1.21 },
  ]

  it('Matches With Fuzzy String Similarity', async () => {
    const actual = await matcher.matchOrders(orders, transactions)

    expect(actual).toHaveLength(2)
    expect(actual[0].transactions).toHaveLength(1)
    expect(actual[0].transactions[0].customer).toBe('Alexis Abe')
    expect(actual[0].method).toBe(Method.Fuzzy)
    expect(actual[0].confidence).toBeGreaterThan(0)
  })

  it('Returns Empty Transactions When Score Below Threshold', async () => {
    const lowMatchTransactions: Transaction[] = [
      { customer: 'Completely Different', orderId: 'XYZ', date: '2023-07-12', item: 'Other Item', price: 99.99, txnType: 'payment', txnAmount: 99.99 },
    ]

    const actual = await matcher.matchOrders(orders, lowMatchTransactions)

    expect(actual[0].transactions).toHaveLength(0)
    expect(actual[0].confidence).toBe(0)
  })

  it('Respects Custom Fuzzy Threshold', async () => {
    const actual = await matcher.matchOrders(orders, transactions, { fuzzyThreshold: 90 })

    expect(actual[0].transactions).toHaveLength(0)
  })

  it('Respects Block List', async () => {
    const reviewStateEntries = [
      { orderId: '18G', transactionId: '1BG:Alexis Abe:payment', status: Status.Rejected, createdAt: new Date() },
    ]

    const actual = await matcher.matchOrders(orders, transactions, { reviewStateEntries })

    expect(actual[0].transactions).toHaveLength(0)
  })
})
