import { BlockListEntry } from './block-list';

export type MatcherOptions = {
  blockListEntries?: BlockListEntry[];
  fuzzyThreshold?: number;
};
