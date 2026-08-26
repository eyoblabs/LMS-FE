export interface EthiopianDateParts {
  year: number;
  month: number;
  day: number;
}

export interface LiturgicalFeast {
  key: string | null;
  name?: string | null;
  description?: string | null;
  movable: boolean;
  tags: string[];
}

export interface LiturgicalFastingPeriod {
  key: string;
  name: string;
}

export interface LiturgicalRecommendationContent {
  course?: { id: string; title: string; titleAmharic?: string };
  lesson?: { id: string; title: string; course_id: string };
  audioAssignment?: { id: string; title: string; lesson_id: string };
  externalUrl?: string;
}

export interface LiturgicalRecommendation {
  id: string;
  category: string;
  title: string;
  titleAmharic?: string;
  description?: string;
  descriptionAmharic?: string;
  matchType: string;
  priority: number;
  content: LiturgicalRecommendationContent;
}

/** Normalized payload from GET /api/liturgical-calendar/today. */
export interface LiturgicalBrief {
  ethiopianDate?: EthiopianDateParts;
  gregorianDate?: EthiopianDateParts;
  formattedDate?: string;
  formattedDateGeez?: string;
  isFastingDay: boolean;
  weeklyFast: boolean;
  feasts: LiturgicalFeast[];
  fastingPeriods: LiturgicalFastingPeriod[];
  recommendations: LiturgicalRecommendation[];
}
