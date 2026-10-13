export interface GemgamiBadgeCounts {
  reviewQueue: number;
  liveClasses: number;
  discussions: number;
  notifications: number;
}

export interface RawGemgamiBadgeCounts {
  review_queue?: number;
  live_classes?: number;
  discussions?: number;
  notifications?: number;
}

export function parseGemgamiBadges(raw: RawGemgamiBadgeCounts): GemgamiBadgeCounts {
  return {
    reviewQueue: raw.review_queue ?? 0,
    liveClasses: raw.live_classes ?? 0,
    discussions: raw.discussions ?? 0,
    notifications: raw.notifications ?? 0,
  };
}
