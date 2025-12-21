import { isRejected, getTransactionId } from '../matcher-utility'
import { ReviewStateEntry, Transaction, Status } from '../../types'

describe('Is Rejected', () => {
  const reviewStateEntries: ReviewStateEntry[] = [
    { orderId: '18G', transactionId: '1BG', status: Status.Rejected, createdAt: new Date() },
    { orderId: '20S', transactionId: 'ZOS', status: Status.Rejected, createdAt: new Date() },
  ]

  it('Returns True When Rejected Pair Exists', () => {
    const actual = isRejected('18G', '1BG', reviewStateEntries)
    expect(actual).toBe(true)
  })

  it('Returns False When Pair Does Not Exist', () => {
    const actual = isRejected('99X', 'NONE', reviewStateEntries)
    expect(actual).toBe(false)
  })

  it('Returns False When Empty Review State', () => {
    const actual = isRejected('18G', '1BG', [])
    expect(actual).toBe(false)
  })

  it('Returns False When Pair Exists But Not Rejected', () => {
    const approvedEntries: ReviewStateEntry[] = [
      { orderId: '18G', transactionId: '1BG', status: Status.Approved, createdAt: new Date() },
    ]
    const actual = isRejected('18G', '1BG', approvedEntries)
    expect(actual).toBe(false)
  })
})

describe('Get Transaction Id', () => {
  it('Returns Formatted Transaction Id', () => {
    const transaction: Transaction = {
      orderId: '18G',
      customer: 'Alexis Abe',
      date: '2023-07-12',
      item: 'Tool A',
      price: 1.23,
      txnType: 'payment',
      txnAmount: 1.23,
    }

    const actual = getTransactionId(transaction)

    expect(actual).toBe('18G:Alexis Abe:payment')
  })
})
