// === 1. ĐỊNH DANH CHUNG ===
export type BookId = 'tri-tue' | 'hanh-vi' | 'suc-khoe';

export type AgeStageId = '0-1' | '1-2' | '2-3' | '3-6' | '6-8';

export type RouteSection =
  | 'home'
  | 'books'
  | 'ages'
  | 'scenarios'
  | 'toolkit'
  | 'tracker';

export type ToolkitTabId = 'health' | 'safety' | 'calm';

// === 2. THƯ VIỆN 3 CUỐN SÁCH & BÀI HỌC MICRO-LEARNING ===
export interface Book {
  id: BookId;
  title: string;
  englishTitle: string;
  subtitle: string;
  description: string;
  colorKey: 'indigo' | 'amber' | 'teal';
  highlights: string[];
  officialPdfUrl: string;
  sourceNote: string;
  pagesCount: number;
}

export interface LessonActivity {
  title: string;
  ageRange?: string;
  steps: string[];
}

export interface Lesson {
  id: string;
  bookId: BookId;
  order: number;
  title: string;
  readMinutes: number;
  ageTags: AgeStageId[];
  summary: string;
  keyQuote: string;
  corePoints: string[];
  doList: string[];
  dontList: string[];
  tryToday: {
    title: string;
    action: string;
    samplePhrase?: string;
  };
  suggestedPlay?: LessonActivity;
  medicalNotice?: string;
}

// === 3. BẢN ĐỒ PHÁT TRIỂN 0–8 TUỔI ===
export interface AgeSubStage {
  id: string;
  label: string;
  safeAndLoved: string[];
  mindAndEmotion: string[];
  activities: string[];
  toys: string[];
}

export interface AgeStage {
  id: AgeStageId;
  label: string;
  shortTagline: string;
  normalAtThisAge: string;
  subStages?: AgeSubStage[];
  mindAndEmotion: string[];
  behaviourAndExpectations: {
    canExpect: string[];
    doNotExpectYet: string[];
    parentTips: string[];
  };
  healthAndSafety: string[];
  activities: string[];
  toys: string[];
}

// === 4. THỰC HÀNH TÌNH HUỐNG (SIMULATOR) ===
export type OptionQuality = 'optimal' | 'partial' | 'reconsider';

export interface ScenarioOption {
  id: string;
  label: string;
  quality: OptionQuality;
  feedbackTitle: string;
  explanation: string;
  samplePhrase: string;
}

export interface Scenario {
  id: string;
  title: string;
  category: 'hanh-vi' | 'cam-xuc' | 'thoi-quen' | 'an-toan';
  ageRange: string;
  relatedBookId: BookId;
  relatedLessonId?: string;
  context: string;
  parentFeeling: string;
  whyItHappens: string;
  options: ScenarioOption[];
}

// === 5. CẨM NANG SỨC KHỎE, AN TOÀN & BÌNH TĨNH ===
export interface WarningSign {
  id: string;
  title: string;
  detail: string;
  urgency: 'immediate' | 'soon';
}

export interface HealthCondition {
  id: string;
  name: string;
  shortDesc: string;
  signs: string[];
  homeCare: string[];
  avoidList: string[];
  whenToSeeDoctor: string[];
}

export type SafetyCategoryId =
  | 'burns'
  | 'choking'
  | 'drowning'
  | 'falls'
  | 'electric-chemicals'
  | 'outdoors';

export interface SafetyCheckItem {
  id: string;
  categoryId: SafetyCategoryId;
  categoryLabel: string;
  text: string;
  ageNote?: string;
}

// === 6. NHẬT KÝ, THÓI QUEN & TRẠNG THÁI LƯU CỤC BỘ (localStorage) ===
export interface DailyHabit {
  id: string;
  label: string;
  bookId: BookId;
  tip: string;
}

export type JournalMood = 'warm' | 'proud' | 'calm' | 'tired';

export interface JournalEntry {
  id: string;
  date: string;
  createdAt: number;
  mood: JournalMood;
  note: string;
}

export interface UserProgressState {
  version: number;
  completedLessonIds: string[];
  scenarioResults: Record<
    string,
    {
      selectedOptionId: string;
      quality: OptionQuality;
      completedAt: number;
    }
  >;
  checkedSafetyIds: string[];
  dailyHabitsByDate: Record<string, string[]>;
  journalEntries: JournalEntry[];
}
