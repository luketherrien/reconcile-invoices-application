# Decision Log

---

## String Matching Library

**Decision:** Use `fuzzball` for fuzzy string matching

**Why:**
- Purpose-built for record deduplication/matching (our exact use case)
- Multiple algorithms: `token_sort_ratio` (reordered words), `partial_ratio` (OCR errors), `ratio` (exact-ish)
- 0-100 scoring scale → easy threshold tuning
- Lightweight vs alternatives (fuse.js = search UI, natural = overkill)

**Implementation:**
- Names: `token_sort_ratio` (handles "Brian Bell" → "Bryan Ball")
- Order IDs: `partial_ratio` (handles "18G" → "1BG")
- Weighted average for final confidence score

---

## Fuzzy Matching Weights

**Decision:** Order ID 40%, Customer 30%, Item 15%, Price 15%

**Why:**
- Order ID is primary key, highest weight for matching accuracy
- Customer is required field, second highest for validation
- Item and price are optional/may vary, lower weights

---

