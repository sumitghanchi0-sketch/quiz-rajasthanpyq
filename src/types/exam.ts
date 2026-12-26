export type BoardId = 'RSSB' | 'RPSC';

export type PaperCategory = 'mock' | 'pyq';

export interface MatchRow {
  left: string;
  right: string;
}

export interface MatchTable {
  leftHeader?: string;
  rightHeader?: string;
  rows: MatchRow[];
}

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctIndex: number; // 0..3 for A..D, or -1 if deleted (*)
  isDeleted?: boolean;
  subject?: string;
  explanation?: string;
  matchTable?: MatchTable;
}

export interface MarkingScheme {
  positiveMarks: number;
  negativeMarkingEnabled: boolean;
  negativeMarks: number;
  deletedBonusEnabled: boolean;
}

export interface ExamPaper {
  id: string;
  title: string;
  category: PaperCategory;
  board: BoardId;
  examName: string;
  year?: number;
  shiftOrDate?: string;
  durationMinutes: number;
  hasOptionE: boolean;
  optionELabel?: string;
  marking: MarkingScheme;
  questions: Question[];
  source?: 'firestore' | 'sample';
  createdAt?: string;
  updatedAt?: string;
}

export type PaletteStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'option_e'
  | 'marked'
  | 'answered_marked';

export interface QuestionResponse {
  selectedIndex: number | null; // 0..3 = A..D, 4 = Option E, null = unattempted
  markedForReview: boolean;
  visited: boolean;
}

export type EvaluatedStatus = 'correct' | 'wrong' | 'option_e' | 'skipped' | 'deleted';

export interface EvaluatedQuestion {
  question: Question;
  index: number;
  selectedIndex: number | null;
  status: EvaluatedStatus;
  marksAwarded: number;
}

export interface ExamEvaluationResult {
  totalQuestions: number;
  maxMarks: number;
  totalScore: number;
  accuracyPercent: number;
  attemptedCount: number;
  correctCount: number;
  wrongCount: number;
  optionECount: number;
  skippedCount: number;
  deletedCount: number;
  bonusMarks: number;
  negativeDeducted: number;
  timeTakenSeconds: number;
  details: EvaluatedQuestion[];
}
