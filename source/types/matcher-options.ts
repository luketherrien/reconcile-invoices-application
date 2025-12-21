import { ReviewStateEntry } from './review-state-entry';

export type MatcherOptions = {
  reviewStateEntries?: ReviewStateEntry[];
  fuzzyThreshold?: number;
};
