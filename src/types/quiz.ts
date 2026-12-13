export type TopicId =
  | 'MAD-MVP'
  | 'MAD-ARCH'
  | 'MAD-TEAM'
  | 'MAD-UXUI'
  | 'MAD-FLOW'
  | 'MAD-API'
  | 'MAD-DATA'
  | 'MAD-ASYNC'
  | 'MAD-DEVICE'
  | 'MAD-SEC'
  | 'MAD-TEST'
  | 'MAD-RELEASE';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type QuestionBankId = 'ptit-curated' | 'official-sources';

export type QuestionBankFilter = 'all' | QuestionBankId | 'high-yield';

export interface QuestionBankInfo {
  id: QuestionBankId;
  shortLabel: string;
  title: string;
  description: string;
  attribution: string;
}

export interface QuestionSource {
  name: string;
  url: string;
  license: string;
  originalQuestion?: string;
}

export interface Topic {
  id: TopicId;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  keywords: readonly string[];
  studyGuide: string;
}

export type OptionIndex = 0 | 1 | 2 | 3;

export interface RawQuestion {
  id: string;
  topicId: TopicId;
  difficulty: Difficulty;
  keywords: readonly string[];
  question: string;
  codeSnippet?: string;
  options: readonly [string, string, string, string];
  correctIndex: OptionIndex;
  /** Complete answer key for a question with multiple correct options. */
  correctIndices?: readonly [OptionIndex, OptionIndex, ...OptionIndex[]];
  hint: string;
  explanation: string;
  theory: string;
  examTip: string;
  source?: QuestionSource;
}

export interface Question extends RawQuestion {
  bankId: QuestionBankId;
}

export type CuratedExamCategory = 'standard' | 'focused';

export interface CuratedExamPaper {
  id: string;
  code: string;
  category: CuratedExamCategory;
  title: string;
  subtitle: string;
  description: string;
  selectionCriteria: string;
  durationMinutes: number;
  recommended?: boolean;
  badge?: string;
  questionIds: readonly string[];
}

export type StudyMode = 'practice' | 'exam' | 'wrong-review' | 'bookmarked' | 'keyword';

export type DifficultyFilter = 'all' | Difficulty;

export type QuestionStatusFilter = 'all' | 'unseen' | 'wrong' | 'bookmarked';

export interface SessionQuestionItem {
  questionId: string;
  /** Maps displayed option slot (0..3) -> original option index (0..3) */
  optionOrder: readonly [number, number, number, number];
}

export interface QuestionAttempt {
  /** Displayed option index chosen by the user (0..3), or null if unselected */
  selectedDisplayIndex: OptionIndex | null;
  /** Selected display slots for a multiple-answer question. */
  selectedDisplayIndices?: readonly OptionIndex[];
  /** True once the answer has been checked (immediately in practice, or upon submit in exam) */
  checked: boolean;
  /** True/false once checked, null before check */
  isCorrect: boolean | null;
  /** User flagged this question inside the current session */
  flagged: boolean;
  /** User revealed the study hint before answering */
  hintUsed?: boolean;
  checkedAt?: number;
}

export interface QuizSession {
  id: string;
  mode: StudyMode;
  title: string;
  subtitle: string;
  bankFilter?: QuestionBankFilter;
  topicId?: TopicId;
  keyword?: string;
  examPaperId?: string;
  difficultyFilter: DifficultyFilter;
  items: SessionQuestionItem[];
  attempts: Record<string, QuestionAttempt>;
  currentIndex: number;
  startedAt: number;
  updatedAt: number;
  /** Set for exam mode (in seconds) */
  timeLimitSeconds?: number;
  /** Remaining countdown seconds for exam mode */
  remainingSeconds?: number;
  completed: boolean;
  completedAt?: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface QuestionStat {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  lastSeenAt: number;
  inWrongBank: boolean;
}

export interface SessionHistoryEntry {
  id: string;
  mode: StudyMode;
  title: string;
  topicId?: TopicId;
  examPaperId?: string;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  accuracyPercent: number;
  scoreOutOf10: number;
  durationSeconds: number;
  completedAt: number;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  selectedBank: QuestionBankFilter;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  autoShowExplanation: boolean;
  removeWrongWhenCorrect: boolean;
}

export interface UserProgressStore {
  version: 1;
  activeSession: QuizSession | null;
  questionStats: Record<string, QuestionStat>;
  bookmarks: string[];
  history: SessionHistoryEntry[];
  /** ISO date strings YYYY-MM-DD when the user answered at least one question */
  studyDays: string[];
  /** Topics whose theory study guide the user has completed */
  studiedTheoryTopics?: TopicId[];
  preferences: UserPreferences;
}
