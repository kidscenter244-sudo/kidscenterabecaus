export type CategoryId =
  | 'counting'
  | 'direct'
  | 'little-plus'
  | 'little-minus'
  | 'big-plus'
  | 'family-plus'
  | 'big-minus'
  | 'family-minus'
  | 'multiplication'
  | 'division'
  | 'introduction';

export type TileIconType =
  | 'tutorial'
  | 'formula'
  | 'review'
  | 'random-plus'
  | 'random-mix'
  | 'mental'
  | 'play'
  | 'abacus-num'
  | 'book';

export type LessonMode = 'practice' | 'tutorial' | 'mental' | 'introduction';

export interface LessonTile {
  id: string;
  label: string;
  formulaTop?: string;
  formulaHint?: string;
  icon: TileIconType;
  mode: LessonMode;
  rods?: number;
  ruleKey: string;
}

export interface CategoryDef {
  id: CategoryId;
  name: string;
  sidebarIcon: 'abacus' | 'multiply' | 'divide' | 'book';
  stripeColorA: string;
  stripeColorB: string;
  tiles: LessonTile[];
}

export interface QuestionItem {
  id: string;
  displayType: 'stack' | 'counting' | 'multiply' | 'divide';
  /** Vertical numbers to add/subtract, e.g. [14, -3, 4] or single target for counting */
  terms: number[];
  /** Left-hand operator symbols or formula hint for this specific question */
  hintFormula?: string;
  /** Exact expected numeric answer */
  answer: number;
  /** Optional subtitle prompt (e.g. "Set on the Abacus") */
  promptLabel?: string;
}

export type LessonStatus = 'none' | 'attempted' | 'mastered';

export type ProgressMap = Record<string, { status: LessonStatus; bestScore: number }>;

export interface TutorialStep {
  instruction: string;
  formula?: string;
  highlightRodFromRight?: number; // 0 = ones, 1 = tens
  highlightBead?: 'heaven' | 'earth-0' | 'earth-1' | 'earth-2' | 'earth-3';
  expectedValue: number;
}
