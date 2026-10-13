export interface GemgamiBadgeCounts {
  reviewQueue: number;
  liveClasses: number;
  discussions: number;
  teacherVerification: number;
  notifications: number;
}

export interface RawGemgamiBadgeCounts {
  review_queue?: number;
  reviewQueue?: number;
  live_classes?: number;
  live_sessions?: number;
  liveClasses?: number;
  discussions?: number;
  teacher_verification?: number;
  teacherVerification?: number;
  notifications?: number;
}

export function parseGemgamiBadges(raw: RawGemgamiBadgeCounts): GemgamiBadgeCounts {
  return {
    reviewQueue: raw.reviewQueue ?? raw.review_queue ?? 0,
    liveClasses: raw.liveClasses ?? raw.live_classes ?? raw.live_sessions ?? 0,
    discussions: raw.discussions ?? 0,
    teacherVerification: raw.teacherVerification ?? raw.teacher_verification ?? 0,
    notifications: raw.notifications ?? 0,
  };
}

