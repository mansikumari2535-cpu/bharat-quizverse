// Lightweight module index so Profile & Category summaries avoid bundling 64 KB of full culture lessons.
import type { DifficultyLevel } from "../types/bharat";

export interface CultureStudyMetaItem {
  id: string;
  level: DifficultyLevel;
}

export const CULTURE_STUDY_META: CultureStudyMetaItem[] = [
  {
    "id": "culture-beg-1",
    "level": "beginner"
  },
  {
    "id": "culture-beg-2",
    "level": "beginner"
  },
  {
    "id": "culture-beg-3",
    "level": "beginner"
  },
  {
    "id": "culture-beg-4",
    "level": "beginner"
  },
  {
    "id": "culture-int-1",
    "level": "intermediate"
  },
  {
    "id": "culture-int-2",
    "level": "intermediate"
  },
  {
    "id": "culture-int-3",
    "level": "intermediate"
  },
  {
    "id": "culture-int-4",
    "level": "intermediate"
  },
  {
    "id": "culture-adv-1",
    "level": "advanced"
  },
  {
    "id": "culture-adv-2",
    "level": "advanced"
  },
  {
    "id": "culture-adv-3",
    "level": "advanced"
  },
  {
    "id": "culture-adv-4",
    "level": "advanced"
  }
];
