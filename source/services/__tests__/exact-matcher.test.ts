import { ExactMatcher } from '../exact-matcher'
import { Order, Transaction, Status, Method } from '../../types'

describe('Exact Matcher', () => {
  const matcher = new ExactMatcher()

  const orders: Order[] = [
    { customer: 'Alex Abel', orderId: '18G', date: '2023-07-11', item: 'Tool A', price: 1.23 },
    { customer: 'Brian Bell', orderId: '20S', date: '2023-08-08', item: 'Toy B', price: 3.21 },
  ]

  const transactions: Transaction[] = [
    { customer: 'Alex Abel', orderId: '18G', date: '2023-07-12', item: 'Tool A', price: 1.23, txnType: 'payment', txnAmount: 1.23 },
    { customer: 'Alexis Abe', orderId: '1BG', date: '2023-07-12', item: 'Tool A', price: 1.23, txnType: 'payment', txnAmount: 1.23 },
  ]

  it('Matches When Customer And OrderId Are Exact', async () => {
    const actual = await matcher.matchOrders(orders, transactions)

    expect(actual).toHaveLength(2)
    expect(actual[0].transactions).toHaveLength(1)
    expect(actual[0].transactions[0].customer).toBe('Alex Abel')
    expect(actual[0].confidence).toBe(1.0)
    expect(actual[0].method).toBe(Method.Exact)
  })

  it('Returns Empty Transactions When No Match', async () => {
    const actual = await matcher.matchOrders(orders, transactions)

    expect(actual[1].transactions).toHaveLength(0)
    expect(actual[1].confidence).toBe(0)
  })

  it('Matches Case Insensitive', async () => {
    const upperCaseOrders: Order[] = [
      { customer: 'ALEX ABEL', orderId: '18G', date: '2023-07-11', item: 'Tool A', price: 1.23 },
    ]

    const actual = await matcher.matchOrders(upperCaseOrders, transactions)

    expect(actual[0].transactions).toHaveLength(1)
  })

  it('Respects Block List', async () => {
    const reviewStateEntries = [
      { orderId: '18G', transactionId: '18G:Alex Abel:payment', status: Status.Rejected, createdAt: new Date() },
    ]

    const actual = await matcher.matchOrders(orders, transactions, { reviewStateEntries })

    expect(actual[0].transactions).toHaveLength(0)
  })
})
