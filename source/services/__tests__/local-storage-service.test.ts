import { localStorageService } from '../local-storage-service'
import { Order, Transaction, ReviewStateEntry, Status } from '../../types'
import { STORAGE_KEYS } from '../../types/local-storage'

describe('Local Storage Service', () => {
  beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()
  })

  describe('Load Orders', () => {
    const mockOrders: Order[] = [
      { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', item: 'Widget', price: 99.99 },
      { orderId: 'ORD002', customer: 'Jane Smith', date: '2024-01-16', item: 'Gadget', price: 49.99 },
    ]

    it('Returns Orders From Local Storage When Available', async () => {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(mockOrders))

      const actual = await localStorageService.loadOrders()

      expect(actual).toEqual(mockOrders)
    })

    it('Fetches Orders From JSON When Local Storage Empty', async () => {
      global.fetch = jest.fn().mockResolvedValueOnce({
        json: async () => mockOrders,
      })

      const actual = await localStorageService.loadOrders()

      expect(actual).toEqual(mockOrders)
      expect(fetch).toHaveBeenCalledWith('/data/orders.json')
      expect(localStorage.getItem(STORAGE_KEYS.ORDERS)).toBe(JSON.stringify(mockOrders))
    })

    it('Fetches Orders From JSON When Local Storage Has Invalid Data', async () => {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify({ invalid: 'data' }))
      global.fetch = jest.fn().mockResolvedValueOnce({
        json: async () => mockOrders,
      })

      const actual = await localStorageService.loadOrders()

      expect(actual).toEqual(mockOrders)
      expect(fetch).toHaveBeenCalledWith('/data/orders.json')
    })
  })

  describe('Save Orders', () => {
    it('Saves Orders To Local Storage', () => {
      const orders: Order[] = [
        { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', item: 'Widget', price: 99.99 },
      ]

      localStorageService.saveOrders(orders)

      const actual = localStorage.getItem(STORAGE_KEYS.ORDERS)

      expect(actual).toBe(JSON.stringify(orders))
    })
  })

  describe('Load Transactions', () => {
    const mockTransactions: Transaction[] = [
      { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', txnType: 'payment', txnAmount: 99.99 },
      { orderId: 'ORD002', customer: 'Jane Smith', date: '2024-01-16', txnType: 'refund', txnAmount: 49.99 },
    ]

    it('Returns Transactions From Local Storage When Available', async () => {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(mockTransactions))

      const actual = await localStorageService.loadTransactions()

      expect(actual).toEqual(mockTransactions)
    })

    it('Fetches Transactions From JSON When Local Storage Empty', async () => {
      global.fetch = jest.fn().mockResolvedValueOnce({
        json: async () => mockTransactions,
      })

      const actual = await localStorageService.loadTransactions()

      expect(actual).toEqual(mockTransactions)
      expect(fetch).toHaveBeenCalledWith('/data/transactions.json')
      expect(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)).toBe(JSON.stringify(mockTransactions))
    })

    it('Fetches Transactions From JSON When Local Storage Has Invalid Data', async () => {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify([{ invalid: 'data' }]))
      global.fetch = jest.fn().mockResolvedValueOnce({
        json: async () => mockTransactions,
      })

      const actual = await localStorageService.loadTransactions()

      expect(actual).toEqual(mockTransactions)
      expect(fetch).toHaveBeenCalledWith('/data/transactions.json')
    })
  })

  describe('Save Transactions', () => {
    it('Saves Transactions To Local Storage', () => {
      const transactions: Transaction[] = [
        { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', txnType: 'payment', txnAmount: 99.99 },
      ]

      localStorageService.saveTransactions(transactions)

      const actual = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)

      expect(actual).toBe(JSON.stringify(transactions))
    })
  })

  describe('Load Review State', () => {
    it('Returns Review State From Local Storage', () => {
      const mockReviewState: ReviewStateEntry[] = [
        { orderId: 'ORD001', transactionId: 'TXN001', status: Status.Approved, createdAt: new Date('2024-01-15') },
        { orderId: 'ORD002', transactionId: 'TXN002', status: Status.Rejected, createdAt: new Date('2024-01-16') },
      ]
      localStorage.setItem(STORAGE_KEYS.REVIEW_STATE, JSON.stringify(mockReviewState))

      const actual = localStorageService.loadReviewState()

      expect(actual).toHaveLength(2)
      expect(actual[0].orderId).toBe('ORD001')
      expect(actual[0].status).toBe(Status.Approved)
    })

    it('Returns Empty Array When No Review State Exists', () => {
      const actual = localStorageService.loadReviewState()

      expect(actual).toEqual([])
    })

    it('Returns Empty Array When Review State Has Invalid Data', () => {
      localStorage.setItem(STORAGE_KEYS.REVIEW_STATE, JSON.stringify({ invalid: 'data' }))

      const actual = localStorageService.loadReviewState()

      expect(actual).toEqual([])
    })

    it('Deserializes String Dates To Date Objects', () => {
      const mockReviewState = [
        { orderId: 'ORD001', transactionId: 'TXN001', status: Status.Approved, createdAt: '2024-01-15T10:00:00Z' },
      ]
      localStorage.setItem(STORAGE_KEYS.REVIEW_STATE, JSON.stringify(mockReviewState))

      const actual = localStorageService.loadReviewState()

      expect(actual[0].createdAt).toBeInstanceOf(Date)
      expect(actual[0].createdAt.toISOString()).toBe('2024-01-15T10:00:00.000Z')
    })

    it('Preserves Date Objects', () => {
      const date = new Date('2024-01-15T10:00:00Z')
      const mockReviewState = [
        { orderId: 'ORD001', transactionId: 'TXN001', status: Status.Approved, createdAt: date },
      ]
      localStorage.setItem(STORAGE_KEYS.REVIEW_STATE, JSON.stringify(mockReviewState))

      const actual = localStorageService.loadReviewState()

      expect(actual[0].createdAt).toBeInstanceOf(Date)
    })
  })

  describe('Save Review State', () => {
    it('Saves Review State To Local Storage', () => {
      const reviewState: ReviewStateEntry[] = [
        { orderId: 'ORD001', transactionId: 'TXN001', status: Status.Approved, createdAt: new Date('2024-01-15') },
      ]

      localStorageService.saveReviewState(reviewState)

      const actual = localStorage.getItem(STORAGE_KEYS.REVIEW_STATE)

      expect(actual).toBe(JSON.stringify(reviewState))
    })
  })

  describe('Reset To Defaults', () => {
    it('Clears Local Storage And Reloads From JSON Files', async () => {
      const mockOrders: Order[] = [
        { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', item: 'Widget', price: 99.99 },
      ]
      const mockTransactions: Transaction[] = [
        { orderId: 'ORD001', customer: 'John Doe', date: '2024-01-15', txnType: 'payment', txnAmount: 99.99 },
      ]

      localStorage.setItem(STORAGE_KEYS.ORDERS, 'old-orders')
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, 'old-transactions')
      localStorage.setItem(STORAGE_KEYS.REVIEW_STATE, 'old-review-state')

      global.fetch = jest.fn()
        .mockResolvedValueOnce({ json: async () => mockOrders })
        .mockResolvedValueOnce({ json: async () => mockTransactions })

      await localStorageService.resetToDefaults()

      expect(localStorage.getItem(STORAGE_KEYS.ORDERS)).toBe(JSON.stringify(mockOrders))
      expect(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)).toBe(JSON.stringify(mockTransactions))
      expect(localStorage.getItem(STORAGE_KEYS.REVIEW_STATE)).toBeNull()
    })

    it('Fetches Both JSON Files In Parallel', async () => {
      const mockOrders: Order[] = []
      const mockTransactions: Transaction[] = []

      global.fetch = jest.fn()
        .mockResolvedValueOnce({ json: async () => mockOrders })
        .mockResolvedValueOnce({ json: async () => mockTransactions })

      await localStorageService.resetToDefaults()

      expect(fetch).toHaveBeenCalledTimes(2)
      expect(fetch).toHaveBeenCalledWith('/data/orders.json')
      expect(fetch).toHaveBeenCalledWith('/data/transactions.json')
    })
  })
})
