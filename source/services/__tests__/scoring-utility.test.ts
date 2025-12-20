import {
  scoreCustomerSimilarity,
  scoreOrderIdSimilarity,
  scoreItemSimilarity,
  scorePriceMatch,
} from '../scoring-utility'

describe('Score Customer Similarity', () => {
  it('Returns 100 For Identical Names', () => {
    const actual = scoreCustomerSimilarity('Brian Bell', 'Brian Bell')
    expect(actual).toBe(100)
  })

  it('Handles Reordered Words', () => {
    const actual = scoreCustomerSimilarity('Brian Bell', 'Bell Brian')
    expect(actual).toBeGreaterThan(80)
  })

  it('Handles Name Typos', () => {
    const actual = scoreCustomerSimilarity('Brian Bell', 'Bryan Ball')
    expect(actual).toBeGreaterThan(70)
  })

  it('Handles Case Insensitivity', () => {
    const actual = scoreCustomerSimilarity('BRIAN BELL', 'brian bell')
    expect(actual).toBe(100)
  })
})

describe('Score Order Id Similarity', () => {
  it('Returns 100 For Identical IDs', () => {
    const actual = scoreOrderIdSimilarity('18G', '18G')
    expect(actual).toBe(100)
  })

  it('Handles OCR Errors', () => {
    const actual = scoreOrderIdSimilarity('18G', '1BG')
    expect(actual).toBeGreaterThan(60)
  })

  it('Handles Partial Matches', () => {
    const actual = scoreOrderIdSimilarity('18056', '1805')
    expect(actual).toBeGreaterThan(75)
  })

  it('Handles Case Insensitivity', () => {
    const actual = scoreOrderIdSimilarity('18G', '18g')
    expect(actual).toBe(100)
  })
})

describe('Score Item Similarity', () => {
  it('Returns 100 For Identical Items', () => {
    const actual = scoreItemSimilarity('Tool A', 'Tool A')
    expect(actual).toBe(100)
  })

  it('Handles Minor Typos', () => {
    const actual = scoreItemSimilarity('Tool A', 'Toolz A')
    expect(actual).toBeGreaterThan(80)
  })

  it('Returns 0 When Transaction Has No Item', () => {
    const actual = scoreItemSimilarity('Tool A', undefined)
    expect(actual).toBe(0)
  })
})

describe('Score Price Match', () => {
  it('Returns 100 For Exact Match', () => {
    const actual = scorePriceMatch(1.23, 1.23)
    expect(actual).toBe(100)
  })

  it('Returns 0 For Different Prices', () => {
    const actual = scorePriceMatch(1.23, 1.24)
    expect(actual).toBe(0)
  })

  it('Returns 0 When Transaction Has No Price', () => {
    const actual = scorePriceMatch(1.23, undefined)
    expect(actual).toBe(0)
  })
})
