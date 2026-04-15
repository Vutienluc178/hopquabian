/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: number;
  q: string;
  a: string;
  h?: string;
  sub?: string;
  img?: string;
  img2?: string;
  options?: string[];
  shuffledOptions?: string[];
  type?: 'normal' | 'quiz';
  lessonName?: string;
  chapter?: string;
}

export interface RewardPenaltyItem {
  id: string;
  text: string;
  icon: string;
  color: string;
  weight: number;
}

export interface SavedSheet {
  id: string;
  name: string;
  grade: string;
  timestamp: number;
  rewards: RewardPenaltyItem[];
  penalties: RewardPenaltyItem[];
}

export type LessonItemType = 'ND' | 'VD' | 'SA' | 'TF' | 'TLN' | 'TL';

export interface LessonItem {
  type: LessonItemType;
  content: string;
  solution?: string;
  options?: string[];
}

export interface LessonConfig {
  id: string;
  name: string;
  url: string;
  chapter?: string;
  selectedForPrint?: boolean;
  items?: LessonItem[];
}

export interface ExamPart1Question {
  id: number;
  q: string;
  options: string[]; // Original options [A, B, C, D]
  shuffledOptions: string[]; // Options after shuffling
  a: string; // Label of correct answer (A, B, C, D)
  img?: string;
  img2?: string;
  explanation?: string;
}

export interface ExamPart2Question {
  id: number;
  q: string;
  a: string; // e.g. "a:đúng, b:sai, c:đúng, d:sai"
  ansRaw?: string; // e.g. "DSDS"
  options?: string[]; // if statements are separate
  img?: string;
  explanation?: string;
}

export interface ExamPart3Question {
  id: number;
  q: string;
  a: string;
  img?: string;
  explanation?: string;
}

export interface ExamData {
  part1: ExamPart1Question[];
  part2: ExamPart2Question[];
  part3: ExamPart3Question[];
  code?: string;
  versions?: ExamData[];
}

export interface ExamSettings {
  part1Url: string;
  part2Url: string;
  part3Url: string;
  title: string;
  subtitle?: string;
  examType?: string;
  school: string;
  subject: string;
  time: string;
  template?: string;
  style?: string;
  columns?: number;
  font?: string;
  fontSize?: number;
  lineSpacing?: number;
  writingLines?: boolean;
  part1Limit?: number;
  part2Limit?: number;
  part3Limit?: number;
  showSolutions?: boolean;
  linesPerQuestion?: number;
  mixMode?: 'random' | 'fixed';
  numVersions?: number;
  startCode?: number;
  showDocCode?: boolean;
}

export interface PrintSettings {
  font: string;
  fontSize: number;
  lineSpacing: number;
  columns: 1 | 2;
  showSolutions: boolean;
  headerInfo: string;
  title: string;
  linesPerQuestion: number;
  margins: number;
  showKeyKnowledge: boolean;
  showQuickAnswerKey: boolean;
  fillInBlanks: boolean;
  template: string;
  style: string;
  showQRCode: boolean;
  showFooter: boolean;
  showDocCode?: boolean;
}

export interface AppSettings {
  students: number;
  questions: number;
  sheetId: string;
  lessons: LessonConfig[];
  rewards: RewardPenaltyItem[];
  penalties: RewardPenaltyItem[];
  exam: ExamSettings;
  quizMode: boolean;
  printSettings: PrintSettings;
}

export type AppState = 
  | 'idle' 
  | 'spinning' 
  | 'result' 
  | 'presentation' 
  | 'presentation_question_only' 
  | 'spinning_student_only' 
  | 'result_student_only' 
  | 'completed';

export interface SpinResult {
  student: number | null;
  question: number | null;
  questionData: Question | null;
}

export interface SessionResult {
  id: string;
  student: string | number;
  type: 'reward' | 'penalty';
  gift: string;
  icon: string;
}

export interface GiftModalState {
  show: boolean;
  type: 'reward' | 'penalty';
  status: 'menu' | 'opening' | 'spinning' | 'revealed';
  activeIndex: number;
  revealedBoxIndex: number;
  finalGift: RewardPenaltyItem | null;
  selectedBoxes: any[];
}
