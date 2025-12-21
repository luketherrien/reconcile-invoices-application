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

## Machine Learning / Training Algorithm

**Decision:** No training algorithm implementation

**Why:**
- Time constraint: Original scope was 4-hour MVP demonstration
- Current blocking implementation is sufficient: Rejected order-transaction pairs are filtered by `AbstractMatcher` and never re-matched
- Diminishing returns: Would require significant additional development time for incremental benefit
- Simple alternatives exist: Static weight/threshold adjustments can be tuned based on user feedback patterns without ML

**What we considered:**
- Dynamic threshold adjustment based on rejection rates
- Field weight learning from approved match patterns
- Confidence score calibration using historical accuracy
- LLM-based matching service

**MVP approach:**
- Review state persistence already prevents re-matching rejected pairs
- Manual weight tuning is acceptable for demonstration purposes

---

