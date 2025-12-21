import { isOrder, isOrderArray, isReviewStateEntry, isReviewStateEntryArray, isTransaction, isTransactionArray } from '../type-guards'
import { Order, ReviewStateEntry, Status, Transaction } from '../../types'

describe('Is Order', () => {
  it('Returns True For Valid Order Object', () => {
    const validOrder: Order = {
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      item: 'Widget',
      price: 99.99,
    }

    const actual = isOrder(validOrder)

    expect(actual).toBe(true)
  })

  it('Returns False For Null', () => {
    const actual = isOrder(null)

    expect(actual).toBe(false)
  })

  it('Returns False For Undefined', () => {
    const actual = isOrder(undefined)

    expect(actual).toBe(false)
  })

  it('Returns False For Primitive Types', () => {
    expect(isOrder('string')).toBe(false)
    expect(isOrder(123)).toBe(false)
    expect(isOrder(true)).toBe(false)
  })

  it('Returns False For Object Missing Required Fields', () => {
    expect(isOrder({ orderId: 'ORD001' })).toBe(false)
    expect(isOrder({ customer: 'John' })).toBe(false)
    expect(isOrder({ orderId: 'ORD001', customer: 'John' })).toBe(false)
  })

  it('Returns False For Object With Wrong Field Types', () => {
    expect(isOrder({
      orderId: 123,
      customer: 'John Doe',
      date: '2024-01-15',
      item: 'Widget',
      price: 99.99,
    })).toBe(false)

    expect(isOrder({
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      item: 'Widget',
      price: 'not-a-number',
    })).toBe(false)
  })

  it('Returns False For Arrays', () => {
    expect(isOrder([])).toBe(false)
    expect(isOrder([{ orderId: 'ORD001' }])).toBe(false)
  })
});

describe('Is Order Array', () => {
  it('Returns True For Valid Order Array', () => {
    const validOrders: Order[] = [
      { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', item: 'Widget', price: 99.99 },
      { orderId: 'ORD002', customer: 'Jane Smith', date: '2024-01-16', item: 'Gadget', price: 49.99 },
    ]

    const actual = isOrderArray(validOrders)

    expect(actual).toBe(true)
  })

  it('Returns True For Empty Array', () => {
    const actual = isOrderArray([])

    expect(actual).toBe(true)
  })

  it('Returns False For Non Array Values', () => {
    expect(isOrderArray(null)).toBe(false)
    expect(isOrderArray(undefined)).toBe(false)
    expect(isOrderArray('string')).toBe(false)
    expect(isOrderArray({})).toBe(false)
  })

  it('Returns False For Array With Invalid Order Objects', () => {
    expect(isOrderArray([{ orderId: 'ORD001' }])).toBe(false)
    expect(isOrderArray([
      { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', item: 'Widget', price: 99.99 },
      { invalid: 'object' },
    ])).toBe(false)
  })
});

describe('Is Review State Entry', () => {
  it('Returns True For Valid Review State Entry Object', () => {
    const validEntry: ReviewStateEntry = {
      orderId: 'ORD001',
      transactionId: 'TXN001',
      status: Status.Approved,
      createdAt: new Date(),
    }

    const actual = isReviewStateEntry(validEntry)

    expect(actual).toBe(true)
  })

  it('Returns True For Entry With String Created At', () => {
    const validEntry = {
      orderId: 'ORD001',
      transactionId: 'TXN001',
      status: Status.Approved,
      createdAt: '2024-01-15T10:00:00Z',
    }

    const actual = isReviewStateEntry(validEntry)

    expect(actual).toBe(true)
  })

  it('Returns True For Entry With Undefined Created At', () => {
    const validEntry = {
      orderId: 'ORD001',
      transactionId: 'TXN001',
      status: Status.Approved,
      createdAt: undefined,
    }

    const actual = isReviewStateEntry(validEntry)

    expect(actual).toBe(true)
  })

  it('Returns True For All Valid Status Values', () => {
    const baseEntry = {
      orderId: 'ORD001',
      transactionId: 'TXN001',
      createdAt: new Date(),
    }

    expect(isReviewStateEntry({ ...baseEntry, status: Status.Approved })).toBe(true)
    expect(isReviewStateEntry({ ...baseEntry, status: Status.Rejected })).toBe(true)
    expect(isReviewStateEntry({ ...baseEntry, status: Status.PendingReview })).toBe(true)
  })

  it('Returns False For Null', () => {
    const actual = isReviewStateEntry(null)

    expect(actual).toBe(false)
  })

  it('Returns False For Undefined', () => {
    const actual = isReviewStateEntry(undefined)

    expect(actual).toBe(false)
  })

  it('Returns False For Object Missing Required Fields', () => {
    expect(isReviewStateEntry({ orderId: 'ORD001' })).toBe(false)
    expect(isReviewStateEntry({
      orderId: 'ORD001',
      transactionId: 'TXN001',
    })).toBe(false)
  })

  it('Returns False For Object With Invalid Status', () => {
    const actual = isReviewStateEntry({
      orderId: 'ORD001',
      transactionId: 'TXN001',
      status: 'InvalidStatus',
      createdAt: new Date(),
    })

    expect(actual).toBe(false)
  })
});

describe('Is Review State Entry Array', () => {
  it('Returns True For Valid Review State Entry Array', () => {
    const validEntries: ReviewStateEntry[] = [
      { orderId: 'ORD001', transactionId: 'TXN001', status: Status.Approved, createdAt: new Date() },
      { orderId: 'ORD002', transactionId: 'TXN002', status: Status.Rejected, createdAt: new Date() },
    ]

    const actual = isReviewStateEntryArray(validEntries)

    expect(actual).toBe(true)
  })

  it('Returns True For Empty Array', () => {
    const actual = isReviewStateEntryArray([])

    expect(actual).toBe(true)
  })

  it('Returns False For Non Array Values', () => {
    expect(isReviewStateEntryArray(null)).toBe(false)
    expect(isReviewStateEntryArray(undefined)).toBe(false)
    expect(isReviewStateEntryArray({})).toBe(false)
  })

  it('Returns False For Array With Invalid Entries', () => {
    const actual = isReviewStateEntryArray([
      { orderId: 'ORD001', transactionId: 'TXN001', status: Status.Approved, createdAt: new Date() },
      { invalid: 'object' },
    ])

    expect(actual).toBe(false)
  })
});

describe('Is Transaction', () => {
  it('Returns True For Valid Transaction Object With All Fields', () => {
    const validTransaction: Transaction = {
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      item: 'Widget',
      price: 99.99,
      txnType: 'payment',
      txnAmount: 99.99,
    }

    const actual = isTransaction(validTransaction)

    expect(actual).toBe(true)
  })

  it('Returns True For Valid Transaction With Optional Fields Undefined', () => {
    const validTransaction = {
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      item: undefined,
      price: undefined,
      txnType: 'payment',
      txnAmount: 99.99,
    }

    const actual = isTransaction(validTransaction)

    expect(actual).toBe(true)
  })

  it('Returns True For Transaction Without Optional Fields', () => {
    const validTransaction = {
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      txnType: 'payment',
      txnAmount: 99.99,
    }

    const actual = isTransaction(validTransaction)

    expect(actual).toBe(true)
  })

  it('Returns False For Null', () => {
    const actual = isTransaction(null)

    expect(actual).toBe(false)
  })

  it('Returns False For Undefined', () => {
    const actual = isTransaction(undefined)

    expect(actual).toBe(false)
  })

  it('Returns False For Object Missing Required Fields', () => {
    expect(isTransaction({ orderId: 'ORD001' })).toBe(false)
    expect(isTransaction({
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      txnType: 'payment',
    })).toBe(false)
  })

  it('Returns False For Object With Wrong Field Types', () => {
    expect(isTransaction({
      orderId: 123,
      customer: 'John Doe',
      date: '2024-01-15',
      txnType: 'payment',
      txnAmount: 99.99,
    })).toBe(false)

    expect(isTransaction({
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      txnType: 'payment',
      txnAmount: 'not-a-number',
    })).toBe(false)
  })

  it('Returns False For Object With Wrong Optional Field Types', () => {
    expect(isTransaction({
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      item: 123,
      txnType: 'payment',
      txnAmount: 99.99,
    })).toBe(false)

    expect(isTransaction({
      orderId: 'ORD001',
      customer: 'John Doe',
      date: '2024-01-15',
      price: 'not-a-number',
      txnType: 'payment',
      txnAmount: 99.99,
    })).toBe(false)
  })
});

describe('Is Transaction Array', () => {
  it('Returns True For Valid Transaction Array', () => {
    const validTransactions: Transaction[] = [
      {
        orderId: 'ORD001',
        customer: 'John Doe',
        date: '2024-01-15',
        item: 'Widget',
        price: 99.99,
        txnType: 'payment',
        txnAmount: 99.99,
      },
      {
        orderId: 'ORD002',
        customer: 'Jane Smith',
        date: '2024-01-16',
        txnType: 'refund',
        txnAmount: 49.99,
      },
    ]

    const actual = isTransactionArray(validTransactions)

    expect(actual).toBe(true)
  })

  it('Returns True For Empty Array', () => {
    const actual = isTransactionArray([])

    expect(actual).toBe(true)
  })

  it('Returns False For Non Array Values', () => {
    expect(isTransactionArray(null)).toBe(false)
    expect(isTransactionArray(undefined)).toBe(false)
    expect(isTransactionArray({})).toBe(false)
  })

  it('Returns False For Array With Invalid Transaction Objects', () => {
    const actual = isTransactionArray([
      {
        orderId: 'ORD001',
        customer: 'John Doe',
        date: '2024-01-15',
        txnType: 'payment',
        txnAmount: 99.99,
      },
      { invalid: 'object' },
    ])

    expect(actual).toBe(false)
  })
})
