import { isBlocked, getTransactionId } from '../matcher-utility'
import { BlockListEntry, Transaction } from '../../types'

describe('Is Blocked', () => {
  const blockListEntries: BlockListEntry[] = [
    { orderId: '18G', transactionId: '1BG', createdAt: new Date() },
    { orderId: '20S', transactionId: 'ZOS', createdAt: new Date() },
  ]

  it('Returns True When Pair Exists', () => {
    const actual = isBlocked('18G', '1BG', blockListEntries)
    expect(actual).toBe(true)
  })

  it('Returns False When Pair Does Not Exist', () => {
    const actual = isBlocked('99X', 'NONE', blockListEntries)
    expect(actual).toBe(false)
  })

  it('Returns False When Empty Block List', () => {
    const actual = isBlocked('18G', '1BG', [])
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
