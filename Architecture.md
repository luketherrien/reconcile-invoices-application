# Architecture

Match **Orders** (invoices) with **Transactions** (bank records) using multiple matching strategies.

## Data Flow

```
Load Data (localStorage)
    ↓
Orders + Transactions
    ↓
Run 3 Matchers (parallel)
├─ Exact
├─ Fuzzy
└─ LLM
    ↓
Combine & Filter Results
    ↓
Display Table
    ↓
User Review (Approve/Reject)
    ↓
Save Review State (localStorage)
    ↓
Rejected transactions excluded from next run
```

## Matchers

| Matcher | Logic | Confidence |
|---------|-------|------------|
| **Exact** | orderId + customer (case-insensitive) | 1.0 |
| **Fuzzy** | String similarity scoring | 0.0 - 1.0 |
| **LLM** | Firebase Gemini AI semantic analysis | 0.0 - 1.0 |

All matchers filter out rejected transactions before matching.

## Review State

- **Key**: `orderId:transactionId`
- **Status**: `Approved | Rejected | PendingReview`
- **Storage**: localStorage
- **Effect**: Rejected transactions excluded from future matcher runs

## Key Files

- `app/orders/page.tsx` - Main orchestration
- `source/services/abstract-matcher.ts` - Matcher base logic
- `source/services/local-storage-service.ts` - Data persistence
- `app/components/order-table.tsx` - Display hierarchy
