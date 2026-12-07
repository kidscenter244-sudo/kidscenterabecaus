import { CategoryDef, LessonTile, QuestionItem, TutorialStep } from '../types/abacus';

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'counting',
    name: 'Counting',
    sidebarIcon: 'abacus',
    stripeColorA: '#3b82f6',
    stripeColorB: '#1d4ed8',
    tiles: [
      { id: 'cnt-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'cnt-tut' },
      { id: 'cnt-0-5', label: '1..4', formulaTop: '1..4', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'cnt-0-5', formulaHint: '1..4' },
      { id: 'cnt-6-9', label: '5..9', formulaTop: '5..9', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'cnt-6-9', formulaHint: '5..9' },
      { id: 'cnt-0-9', label: '0..9', formulaTop: '0..9', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'cnt-0-9', formulaHint: '0..9' },
      { id: 'cnt-10-99', label: '10..99', formulaTop: '10..99', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'cnt-10-99', formulaHint: '10..99' },
      { id: 'cnt-100-999', label: '100..999', formulaTop: '100+', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'cnt-100-999', formulaHint: '100..999' },
      { id: 'cnt-review', label: 'Review', icon: 'review', mode: 'practice', rods: 3, ruleKey: 'cnt-review', formulaHint: 'Review' },
      { id: 'cnt-random', label: 'Random', icon: 'play', mode: 'practice', rods: 3, ruleKey: 'cnt-random', formulaHint: 'Random' },
    ],
  },
  {
    id: 'direct',
    name: 'Direct Add/Sub',
    sidebarIcon: 'abacus',
    stripeColorA: '#2c8a1a',
    stripeColorB: '#5e1b7c',
    tiles: [
      { id: 'dir-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'dir-tut' },
      { id: 'dir-1d4', label: '+-1..4', formulaTop: '+-1234', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'dir-1d4', formulaHint: '+1..+4\n-1..-4' },
      { id: 'dir-5', label: '+-5', formulaTop: '+-5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'dir-5', formulaHint: '+5\n-5' },
      { id: 'dir-6', label: '+-6', formulaTop: '+-6', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'dir-6', formulaHint: '+6\n-6' },
      { id: 'dir-7', label: '+-7', formulaTop: '+-7', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'dir-7', formulaHint: '+7\n-7' },
      { id: 'dir-8', label: '+-8', formulaTop: '+-8', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'dir-8', formulaHint: '+8\n-8' },
      { id: 'dir-9', label: '+-9', formulaTop: '+-9', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'dir-9', formulaHint: '+9\n-9' },
      { id: 'dir-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'dir-review', formulaHint: 'Direct\nAdd/Sub' },
      { id: 'dir-random', label: 'Random', icon: 'play', mode: 'practice', rods: 2, ruleKey: 'dir-random', formulaHint: 'Random' },
      { id: 'dir-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'dir-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'little-plus',
    name: 'Little Friend (5)',
    sidebarIcon: 'abacus',
    stripeColorA: '#8b7a1e',
    stripeColorB: '#6c617d',
    tiles: [
      { id: 'lp-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'lp-tut' },
      { id: 'lp-4', label: '+4', formulaTop: '+4=+5-1', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lp-4', formulaHint: '+4 = +5 -1' },
      { id: 'lp-3', label: '+3', formulaTop: '+3=+5-2', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lp-3', formulaHint: '+3 = +5 -2' },
      { id: 'lp-2', label: '+2', formulaTop: '+2=+5-3', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lp-2', formulaHint: '+2 = +5 -3' },
      { id: 'lp-1', label: '+1', formulaTop: '+1=+5-4', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lp-1', formulaHint: '+1 = +5 -4' },
      { id: 'lp-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'lp-review', formulaHint: '+4 = +5 -1' },
      { id: 'lp-rand-p', label: 'Random', icon: 'random-plus', mode: 'practice', rods: 2, ruleKey: 'lp-rand-p', formulaHint: '+n = +5 -(5-n)' },
      { id: 'lp-rand-m', label: 'Random', icon: 'random-mix', mode: 'practice', rods: 2, ruleKey: 'lp-rand-m', formulaHint: '+n = +5 -(5-n)' },
      { id: 'lp-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'lp-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'little-minus',
    name: 'Little Friend (-5)',
    sidebarIcon: 'abacus',
    stripeColorA: '#4aa2a5',
    stripeColorB: '#644ea3',
    tiles: [
      { id: 'lm-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'lm-tut' },
      { id: 'lm-4', label: '-4', formulaTop: '-4=+1-5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lm-4', formulaHint: '-4 = +1 -5' },
      { id: 'lm-3', label: '-3', formulaTop: '-3=+2-5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lm-3', formulaHint: '-3 = +2 -5' },
      { id: 'lm-2', label: '-2', formulaTop: '-2=+3-5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lm-2', formulaHint: '-2 = +3 -5' },
      { id: 'lm-1', label: '-1', formulaTop: '-1=+4-5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'lm-1', formulaHint: '-1 = +4 -5' },
      { id: 'lm-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'lm-review', formulaHint: '-n = +(5-n) -5' },
      { id: 'lm-rand-p', label: 'Random', icon: 'random-plus', mode: 'practice', rods: 2, ruleKey: 'lm-rand-p', formulaHint: '-n = +(5-n) -5' },
      { id: 'lm-rand-m', label: 'Random', icon: 'random-mix', mode: 'practice', rods: 2, ruleKey: 'lm-rand-m', formulaHint: '-n = +(5-n) -5' },
      { id: 'lm-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'lm-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'big-plus',
    name: 'Big Friend (10)',
    sidebarIcon: 'abacus',
    stripeColorA: '#d97706',
    stripeColorB: '#7c2d12',
    tiles: [
      { id: 'bp-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'bp-tut' },
      { id: 'bp-9', label: '+9', formulaTop: '+9=+10-1', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-9', formulaHint: '+9 = +10 -1' },
      { id: 'bp-8', label: '+8', formulaTop: '+8=+10-2', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-8', formulaHint: '+8 = +10 -2' },
      { id: 'bp-7', label: '+7', formulaTop: '+7=+10-3', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-7', formulaHint: '+7 = +10 -3' },
      { id: 'bp-6', label: '+6', formulaTop: '+6=+10-4', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-6', formulaHint: '+6 = +10 -4' },
      { id: 'bp-5', label: '+5', formulaTop: '+5=+10-5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-5', formulaHint: '+5 = +10 -5' },
      { id: 'bp-4', label: '+4', formulaTop: '+4=+10-6', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-4', formulaHint: '+4 = +10 -6' },
      { id: 'bp-3', label: '+3', formulaTop: '+3=+10-7', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-3', formulaHint: '+3 = +10 -7' },
      { id: 'bp-2', label: '+2', formulaTop: '+2=+10-8', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-2', formulaHint: '+2 = +10 -8' },
      { id: 'bp-1', label: '+1', formulaTop: '+1=+10-9', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bp-1', formulaHint: '+1 = +10 -9' },
      { id: 'bp-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'bp-review', formulaHint: '+n = +10 -(10-n)' },
      { id: 'bp-random', label: 'Random', icon: 'random-mix', mode: 'practice', rods: 3, ruleKey: 'bp-random', formulaHint: 'Big Friend (+10)' },
      { id: 'bp-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'bp-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'family-plus',
    name: 'Family (+)',
    sidebarIcon: 'abacus',
    stripeColorA: '#db2777',
    stripeColorB: '#701a75',
    tiles: [
      { id: 'fp-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'fp-tut' },
      { id: 'fp-6', label: '+6', formulaTop: '+6=+10-5+1', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fp-6', formulaHint: '+6 = +10 -5 +1' },
      { id: 'fp-7', label: '+7', formulaTop: '+7=+10-5+2', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fp-7', formulaHint: '+7 = +10 -5 +2' },
      { id: 'fp-8', label: '+8', formulaTop: '+8=+10-5+3', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fp-8', formulaHint: '+8 = +10 -5 +3' },
      { id: 'fp-9', label: '+9', formulaTop: '+9=+10-5+4', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fp-9', formulaHint: '+9 = +10 -5 +4' },
      { id: 'fp-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'fp-review', formulaHint: 'Family (+)' },
      { id: 'fp-random', label: 'Random', icon: 'random-mix', mode: 'practice', rods: 3, ruleKey: 'fp-random', formulaHint: 'Family (+)' },
      { id: 'fp-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'fp-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'big-minus',
    name: 'Big Friend (-10)',
    sidebarIcon: 'abacus',
    stripeColorA: '#dc2626',
    stripeColorB: '#7f1d1d',
    tiles: [
      { id: 'bm-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'bm-tut' },
      { id: 'bm-9', label: '-9', formulaTop: '-9=-10+1', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-9', formulaHint: '-9 = -10 +1' },
      { id: 'bm-8', label: '-8', formulaTop: '-8=-10+2', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-8', formulaHint: '-8 = -10 +2' },
      { id: 'bm-7', label: '-7', formulaTop: '-7=-10+3', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-7', formulaHint: '-7 = -10 +3' },
      { id: 'bm-6', label: '-6', formulaTop: '-6=-10+4', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-6', formulaHint: '-6 = -10 +4' },
      { id: 'bm-5', label: '-5', formulaTop: '-5=-10+5', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-5', formulaHint: '-5 = -10 +5' },
      { id: 'bm-4', label: '-4', formulaTop: '-4=-10+6', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-4', formulaHint: '-4 = -10 +6' },
      { id: 'bm-3', label: '-3', formulaTop: '-3=-10+7', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-3', formulaHint: '-3 = -10 +7' },
      { id: 'bm-2', label: '-2', formulaTop: '-2=-10+8', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-2', formulaHint: '-2 = -10 +8' },
      { id: 'bm-1', label: '-1', formulaTop: '-1=-10+9', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'bm-1', formulaHint: '-1 = -10 +9' },
      { id: 'bm-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'bm-review', formulaHint: 'Big Friend (-10)' },
      { id: 'bm-random', label: 'Random', icon: 'random-mix', mode: 'practice', rods: 3, ruleKey: 'bm-random', formulaHint: 'Big Friend (-10)' },
      { id: 'bm-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'bm-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'family-minus',
    name: 'Family (-)',
    sidebarIcon: 'abacus',
    stripeColorA: '#0d9488',
    stripeColorB: '#115e59',
    tiles: [
      { id: 'fm-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 2, ruleKey: 'fm-tut' },
      { id: 'fm-6', label: '-6', formulaTop: '-6=-10+5-1', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fm-6', formulaHint: '-6 = -10 +5 -1' },
      { id: 'fm-7', label: '-7', formulaTop: '-7=-10+5-2', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fm-7', formulaHint: '-7 = -10 +5 -2' },
      { id: 'fm-8', label: '-8', formulaTop: '-8=-10+5-3', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fm-8', formulaHint: '-8 = -10 +5 -3' },
      { id: 'fm-9', label: '-9', formulaTop: '-9=-10+5-4', icon: 'formula', mode: 'practice', rods: 2, ruleKey: 'fm-9', formulaHint: '-9 = -10 +5 -4' },
      { id: 'fm-review', label: 'Review', icon: 'review', mode: 'practice', rods: 2, ruleKey: 'fm-review', formulaHint: 'Family (-)' },
      { id: 'fm-random', label: 'Random', icon: 'random-mix', mode: 'practice', rods: 3, ruleKey: 'fm-random', formulaHint: 'Family (-)' },
      { id: 'fm-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 2, ruleKey: 'fm-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'multiplication',
    name: 'Multiplication (x)',
    sidebarIcon: 'multiply',
    stripeColorA: '#2c8a1a',
    stripeColorB: '#5e1b7c',
    tiles: [
      { id: 'mul-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 4, ruleKey: 'mul-tut' },
      { id: 'mul-2', label: 'x2', formulaTop: 'X 2', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-2', formulaHint: '× 2' },
      { id: 'mul-3', label: 'x3', formulaTop: 'X 3', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-3', formulaHint: '× 3' },
      { id: 'mul-4', label: 'x4', formulaTop: 'X 4', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-4', formulaHint: '× 4' },
      { id: 'mul-234', label: 'x234', icon: 'play', mode: 'practice', rods: 4, ruleKey: 'mul-234', formulaHint: '× 2, 3, 4' },
      { id: 'mul-5', label: 'x5', formulaTop: 'X 5', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-5', formulaHint: '× 5' },
      { id: 'mul-6', label: 'x6', formulaTop: 'X 6', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-6', formulaHint: '× 6' },
      { id: 'mul-7', label: 'x7', formulaTop: 'X 7', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-7', formulaHint: '× 7' },
      { id: 'mul-567', label: 'x567', icon: 'play', mode: 'practice', rods: 4, ruleKey: 'mul-567', formulaHint: '× 5, 6, 7' },
      { id: 'mul-8', label: 'x8', formulaTop: 'X 8', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-8', formulaHint: '× 8' },
      { id: 'mul-9', label: 'x9', formulaTop: 'X 9', icon: 'formula', mode: 'practice', rods: 4, ruleKey: 'mul-9', formulaHint: '× 9' },
      { id: 'mul-789', label: 'x789', icon: 'play', mode: 'practice', rods: 4, ruleKey: 'mul-789', formulaHint: '× 7, 8, 9' },
      { id: 'mul-random', label: 'Random', icon: 'play', mode: 'practice', rods: 4, ruleKey: 'mul-random', formulaHint: 'Random ×' },
      { id: 'mul-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 4, ruleKey: 'mul-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'division',
    name: 'Division (÷)',
    sidebarIcon: 'divide',
    stripeColorA: '#4f46e5',
    stripeColorB: '#312e81',
    tiles: [
      { id: 'div-tut', label: 'Tutorial', icon: 'tutorial', mode: 'tutorial', rods: 4, ruleKey: 'div-tut' },
      { id: 'div-2', label: '÷2', formulaTop: '÷ 2', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-2', formulaHint: '÷ 2' },
      { id: 'div-3', label: '÷3', formulaTop: '÷ 3', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-3', formulaHint: '÷ 3' },
      { id: 'div-4', label: '÷4', formulaTop: '÷ 4', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-4', formulaHint: '÷ 4' },
      { id: 'div-234', label: '÷234', icon: 'play', mode: 'practice', rods: 3, ruleKey: 'div-234', formulaHint: '÷ 2, 3, 4' },
      { id: 'div-5', label: '÷5', formulaTop: '÷ 5', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-5', formulaHint: '÷ 5' },
      { id: 'div-6', label: '÷6', formulaTop: '÷ 6', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-6', formulaHint: '÷ 6' },
      { id: 'div-7', label: '÷7', formulaTop: '÷ 7', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-7', formulaHint: '÷ 7' },
      { id: 'div-567', label: '÷567', icon: 'play', mode: 'practice', rods: 3, ruleKey: 'div-567', formulaHint: '÷ 5, 6, 7' },
      { id: 'div-8', label: '÷8', formulaTop: '÷ 8', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-8', formulaHint: '÷ 8' },
      { id: 'div-9', label: '÷9', formulaTop: '÷ 9', icon: 'formula', mode: 'practice', rods: 3, ruleKey: 'div-9', formulaHint: '÷ 9' },
      { id: 'div-789', label: '÷789', icon: 'play', mode: 'practice', rods: 3, ruleKey: 'div-789', formulaHint: '÷ 7, 8, 9' },
      { id: 'div-random', label: 'Random', icon: 'play', mode: 'practice', rods: 4, ruleKey: 'div-random', formulaHint: 'Random ÷' },
      { id: 'div-mental', label: 'Mental', icon: 'mental', mode: 'mental', rods: 3, ruleKey: 'div-mental', formulaHint: 'Mental' },
    ],
  },
  {
    id: 'introduction',
    name: 'Introduction',
    sidebarIcon: 'book',
    stripeColorA: '#64748b',
    stripeColorB: '#475569',
    tiles: [
      { id: 'intro-guide', label: 'Abacus Guide', icon: 'book', mode: 'introduction', rods: 3, ruleKey: 'intro-guide', formulaHint: 'Know Your Soroban' },
    ],
  },
];

function canDirectAddDigit(current: number, add: number): boolean {
  const curH = current >= 5 ? 1 : 0;
  const curE = current % 5;
  const addH = add >= 5 ? 1 : 0;
  const addE = add % 5;
  return curH + addH <= 1 && curE + addE <= 4;
}

function canDirectSubDigit(current: number, sub: number): boolean {
  const curH = current >= 5 ? 1 : 0;
  const curE = current % 5;
  const subH = sub >= 5 ? 1 : 0;
  const subE = sub % 5;
  return curH - subH >= 0 && curE - subE >= 0;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateQuestionsForTile(tile: LessonTile, count = 20): QuestionItem[] {
  const questions: QuestionItem[] = [];
  const key = tile.ruleKey;

  for (let i = 0; i < count; i++) {
    // 1. Counting
    if (key.startsWith('cnt-')) {
      let target = 0;
      if (key === 'cnt-0-5') target = randInt(1, 4);
      else if (key === 'cnt-6-9') target = randInt(5, 9);
      else if (key === 'cnt-0-9') target = randInt(1, 9);
      else if (key === 'cnt-10-99') target = randInt(10, 99);
      else if (key === 'cnt-100-999') target = randInt(100, 999);
      else target = randInt(1, 999);

      questions.push({
        id: `q-${i}`,
        displayType: 'counting',
        terms: [target],
        answer: target,
        hintFormula: tile.formulaHint,
        promptLabel: 'Set on Abacus',
      });
      continue;
    }

    // 2. Direct Add / Sub (matching +-1..4, +-5, +-6, +-7, +-8, +-9 from screenshot!)
    if (key.startsWith('dir-')) {
      const focusDigit =
        key === 'dir-5'
          ? 5
          : key === 'dir-6'
            ? 6
            : key === 'dir-7'
              ? 7
              : key === 'dir-8'
                ? 8
                : key === 'dir-9'
                  ? 9
                  : null;

      if (key === 'dir-5') {
        // Exactly like Screenshot 2 (Turn 2): e.g., 2, 5, 2 or 4, 5, -3
        let total = randInt(1, 4);
        const terms = [total, 5];
        total += 5;
        if (Math.random() > 0.45) {
          const d3 = randInt(1, Math.min(4, 9 - total || 1));
          if (canDirectAddDigit(total, d3)) {
            terms.push(d3);
            total += d3;
          } else {
            const s3 = randInt(1, Math.min(4, total - 5));
            terms.push(-s3);
            total -= s3;
          }
        } else {
          terms.push(-5);
          total -= 5;
        }
        questions.push({
          id: `q-${i}`,
          displayType: 'stack',
          terms,
          answer: total,
          hintFormula: '+5\n-5',
        });
        continue;
      }

      if (focusDigit && focusDigit >= 6) {
        const start = randInt(0, 9 - focusDigit);
        const terms = start > 0 ? [start, focusDigit] : [focusDigit];
        let total = start + focusDigit;
        if (total >= focusDigit && Math.random() > 0.4) {
          terms.push(-focusDigit);
          total -= focusDigit;
        } else if (total < 9) {
          const addMore = randInt(1, 9 - total);
          if (canDirectAddDigit(total, addMore)) {
            terms.push(addMore);
            total += addMore;
          }
        }
        if (terms.length < 3 && canDirectAddDigit(total, 1)) {
          terms.push(1);
          total += 1;
        }
        questions.push({
          id: `q-${i}`,
          displayType: 'stack',
          terms,
          answer: total,
          hintFormula: `+${focusDigit}\n-${focusDigit}`,
        });
        continue;
      }

      const maxD = key === 'dir-1d4' ? 4 : 9;
      const digits = key === 'dir-review' || key === 'dir-random' ? (Math.random() > 0.5 ? 2 : 1) : 1;
      let total = digits === 1 ? randInt(1, maxD) : randInt(11, 88);
      const terms: number[] = [total];
      const rows = 3;

      for (let r = 1; r < rows; r++) {
        const isAdd = Math.random() > 0.4;
        let step = 0;
        for (let tries = 0; tries < 25; tries++) {
          const candidate = digits === 1 ? randInt(1, maxD) : randInt(10, 89);
          const a = isAdd ? candidate : -candidate;
          if (total + a < 0 || total + a >= Math.pow(10, digits)) continue;

          let ok = true;
          let t1 = total;
          let t2 = candidate;
          for (let d = 0; d < digits; d++) {
            const d1 = t1 % 10;
            const d2 = t2 % 10;
            if (isAdd ? !canDirectAddDigit(d1, d2) : !canDirectSubDigit(d1, d2)) {
              ok = false;
              break;
            }
            t1 = Math.floor(t1 / 10);
            t2 = Math.floor(t2 / 10);
          }
          if (ok) {
            step = a;
            break;
          }
        }
        if (step !== 0) {
          terms.push(step);
          total += step;
        }
      }

      if (terms.length < 2) {
        terms.push(1);
        total += 1;
      }

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: total,
        hintFormula: tile.formulaHint,
      });
      continue;
    }

    // 3. Little Friend (+5)
    if (key.startsWith('lp-')) {
      const k =
        key === 'lp-4' ? 4 : key === 'lp-3' ? 3 : key === 'lp-2' ? 2 : key === 'lp-1' ? 1 : randInt(1, 4);
      const validOnesStart = randInt(5 - k, 4);
      const tens = Math.random() > 0.35 ? randInt(1, 8) * 10 : 0;
      const startVal = tens + validOnesStart;
      const terms: number[] = [];
      let running = 0;

      if (Math.random() > 0.4) {
        const pre = tens + randInt(1, 4);
        const diff = startVal - pre;
        terms.push(pre);
        if (diff !== 0) terms.push(diff);
        running = startVal;
      } else {
        terms.push(startVal);
        running = startVal;
      }

      terms.push(k);
      running += k;

      const afterOnes = running % 10;
      if (key === 'lp-rand-m' && afterOnes >= 5 && Math.random() > 0.4) {
        const sub = randInt(1, Math.min(4, afterOnes - 5 || 1));
        if (running - sub >= 0) {
          terms.push(-sub);
          running -= sub;
        }
      } else if (afterOnes < 9 && canDirectAddDigit(afterOnes, 1) && Math.random() > 0.5) {
        terms.push(1);
        running += 1;
      }

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: running,
        hintFormula: `+${k} = +5 -${5 - k}`,
      });
      continue;
    }

    // 4. Little Friend (-5)
    if (key.startsWith('lm-')) {
      const k =
        key === 'lm-4' ? 4 : key === 'lm-3' ? 3 : key === 'lm-2' ? 2 : key === 'lm-1' ? 1 : randInt(1, 4);
      const targetOnesBeforeSub = randInt(5, 5 + k - 1);
      const tens = Math.random() > 0.3 ? randInt(1, 8) * 10 : 0;
      const terms: number[] = [];
      const firstVal = tens + targetOnesBeforeSub;
      if (Math.random() > 0.45 && targetOnesBeforeSub > 5) {
        const split = randInt(1, targetOnesBeforeSub - 5);
        terms.push(firstVal - split);
        terms.push(split);
      } else {
        terms.push(firstVal);
      }
      terms.push(-k);
      let running = firstVal - k;

      if (terms.length === 2) {
        const remOnes = running % 10;
        if (canDirectAddDigit(remOnes, 2)) {
          terms.push(2);
          running += 2;
        } else if (canDirectSubDigit(remOnes, 1) && running >= 1) {
          terms.push(-1);
          running -= 1;
        }
      }

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: running,
        hintFormula: `-${k} = +${5 - k} -5`,
      });
      continue;
    }

    // 5. Big Friend (+10)
    if (key.startsWith('bp-')) {
      const k = key.match(/bp-(\d+)/) ? parseInt(key.match(/bp-(\d+)/)![1], 10) : randInt(1, 9);
      const comp = 10 - k;
      const candidates: number[] = [];
      for (let d = Math.max(1, comp); d <= 9; d++) {
        if (canDirectSubDigit(d, comp)) candidates.push(d);
      }
      const startOnes = candidates.length > 0 ? pick(candidates) : Math.max(comp, 10 - k);
      const tens = randInt(0, 7) * 10;
      const first = tens + startOnes;
      const terms = [first, k];
      let running = first + k;

      if (running + 1 < 99 && canDirectAddDigit(running % 10, 1)) {
        terms.push(1);
        running += 1;
      }

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: running,
        hintFormula: `+${k} = +10 -${comp}`,
      });
      continue;
    }

    // 6. Family (+)
    if (key.startsWith('fp-')) {
      const k = key.match(/fp-(\d+)/) ? parseInt(key.match(/fp-(\d+)/)![1], 10) : randInt(6, 9);
      const tail = k - 5;
      const startOnes = randInt(5, 9 - tail);
      const tens = randInt(0, 7) * 10;
      const first = tens + startOnes;
      const terms = [first, k];
      const running = first + k;

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: running,
        hintFormula: `+${k} = +10 -5 +${tail}`,
      });
      continue;
    }

    // 7. Big Friend (-10)
    if (key.startsWith('bm-')) {
      const k = key.match(/bm-(\d+)/) ? parseInt(key.match(/bm-(\d+)/)![1], 10) : randInt(1, 9);
      const comp = 10 - k;
      const candidates: number[] = [];
      for (let d = 0; d < k; d++) {
        if (canDirectAddDigit(d, comp)) candidates.push(d);
      }
      const startOnes = candidates.length > 0 ? pick(candidates) : 0;
      const tens = randInt(1, 8) * 10;
      const first = tens + startOnes;
      const terms = [first, -k];
      let running = first - k;

      if (canDirectAddDigit(running % 10, 2)) {
        terms.push(2);
        running += 2;
      }

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: running,
        hintFormula: `-${k} = -10 +${comp}`,
      });
      continue;
    }

    // 8. Family (-)
    if (key.startsWith('fm-')) {
      const k = key.match(/fm-(\d+)/) ? parseInt(key.match(/fm-(\d+)/)![1], 10) : randInt(6, 9);
      const tail = k - 5;
      const startOnes = randInt(tail, 4);
      const tens = randInt(1, 8) * 10;
      const first = tens + startOnes;
      const terms = [first, -k];
      const running = first - k;

      questions.push({
        id: `q-${i}`,
        displayType: 'stack',
        terms,
        answer: running,
        hintFormula: `-${k} = -10 +5 -${tail}`,
      });
      continue;
    }

    // 9. Multiplication
    if (key.startsWith('mul-')) {
      let mult = 2;
      if (key === 'mul-234') mult = pick([2, 3, 4]);
      else if (key === 'mul-567') mult = pick([5, 6, 7]);
      else if (key === 'mul-789') mult = pick([7, 8, 9]);
      else if (key === 'mul-random' || key === 'mul-mental') mult = randInt(2, 9);
      else if (key.match(/mul-(\d+)/)) mult = parseInt(key.match(/mul-(\d+)/)![1], 10);

      const multiplicand = randInt(11, 99);
      questions.push({
        id: `q-${i}`,
        displayType: 'multiply',
        terms: [multiplicand, mult],
        answer: multiplicand * mult,
        hintFormula: `${multiplicand} × ${mult}`,
      });
      continue;
    }

    // 10. Division
    if (key.startsWith('div-')) {
      let div = 2;
      if (key === 'div-234') div = pick([2, 3, 4]);
      else if (key === 'div-567') div = pick([5, 6, 7]);
      else if (key === 'div-789') div = pick([7, 8, 9]);
      else if (key === 'div-random' || key === 'div-mental') div = randInt(2, 9);
      else if (key.match(/div-(\d+)/)) div = parseInt(key.match(/div-(\d+)/)![1], 10);

      const quotient = randInt(4, 45);
      const dividend = quotient * div;
      questions.push({
        id: `q-${i}`,
        displayType: 'divide',
        terms: [dividend, div],
        answer: quotient,
        hintFormula: `${dividend} ÷ ${div}`,
      });
      continue;
    }
  }

  return questions;
}

export function getTutorialSteps(categoryId: string): { title: string; steps: TutorialStep[] } {
  switch (categoryId) {
    case 'counting':
      return {
        title: 'Counting on the Soroban',
        steps: [
          {
            instruction: 'Push 1 green Earth bead up to the silver bar to make 1.',
            formula: '1 Earth Bead = 1',
            highlightRodFromRight: 0,
            highlightBead: 'earth-0',
            expectedValue: 1,
          },
          {
            instruction: 'Push the 3rd red Earth bead up — all 3 beads slide up together to make 3!',
            formula: '3 Earth Beads = 3',
            highlightRodFromRight: 0,
            highlightBead: 'earth-2',
            expectedValue: 3,
          },
          {
            instruction: 'Pull the top blue Heaven bead down to the silver bar. 5 + 3 = 8!',
            formula: 'Heaven Bead = 5',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 8,
          },
          {
            instruction: 'Push 1 green bead up on the Tens rod (left) to make 18!',
            formula: 'Tens Rod = 10',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 18,
          },
        ],
      };
    case 'little-minus':
      return {
        title: 'Little Friend (-5) Tutorial: 5 - 4',
        steps: [
          {
            instruction: 'Set 5 on the Ones rod by moving the blue Heaven bead down.',
            formula: 'Set 5',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 5,
          },
          {
            instruction: 'Subtract 4 using -4 = +1 - 5. Step 1: Add +1 (green bead up).',
            formula: '-4 = +1 - 5',
            highlightRodFromRight: 0,
            highlightBead: 'earth-0',
            expectedValue: 6,
          },
          {
            instruction: 'Step 2: Subtract 5 by moving the blue Heaven bead back up. Answer = 1!',
            formula: '-4 = +1 - 5',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 1,
          },
        ],
      };
    case 'little-plus':
      return {
        title: 'Little Friend (+5) Tutorial: 3 + 4',
        steps: [
          {
            instruction: 'Set 3 by clicking the 3rd red Earth bead on the Ones rod.',
            formula: 'Set 3',
            highlightRodFromRight: 0,
            highlightBead: 'earth-2',
            expectedValue: 3,
          },
          {
            instruction: 'Add +4 using +4 = +5 - 1. Step 1: Bring the blue Heaven bead (+5) down.',
            formula: '+4 = +5 - 1',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 8,
          },
          {
            instruction: 'Step 2: Subtract 1 by clicking the 3rd red Earth bead down. 3 + 4 = 7!',
            formula: '+4 = +5 - 1',
            highlightRodFromRight: 0,
            highlightBead: 'earth-2',
            expectedValue: 7,
          },
        ],
      };
    case 'big-plus':
      return {
        title: 'Big Friend (+10) Tutorial: 7 + 8',
        steps: [
          {
            instruction: 'Set 7 on the Ones rod: first move the blue Heaven bead down (5).',
            formula: 'Set 5',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 5,
          },
          {
            instruction: 'Move 2 Earth beads up (click the yellow bead) to complete 7.',
            formula: '5 + 2 = 7',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 7,
          },
          {
            instruction: 'Use +8 = +10 - 2. Step 1: Add +10 on the Tens rod (green bead up).',
            formula: '+8 = +10 - 2',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 17,
          },
          {
            instruction: 'Step 2: Subtract 2 from the Ones rod (click green Earth bead down). 7 + 8 = 15!',
            formula: '+8 = +10 - 2',
            highlightRodFromRight: 0,
            highlightBead: 'earth-0',
            expectedValue: 15,
          },
        ],
      };
    case 'big-minus':
      return {
        title: 'Big Friend (-10) Tutorial: 12 - 7',
        steps: [
          {
            instruction: 'Set 10 on the Tens rod by pushing the green Earth bead up.',
            formula: 'Set 10',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 10,
          },
          {
            instruction: 'Set 2 on the Ones rod (click the yellow Earth bead) to make 12.',
            formula: '10 + 2 = 12',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 12,
          },
          {
            instruction: 'Use -7 = -10 + 3. Step 1: Subtract 10 on the Tens rod.',
            formula: '-7 = -10 + 3',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 2,
          },
          {
            instruction: 'Bring Heaven bead (+5) down on the Ones rod.',
            formula: '+3 = +5 - 2',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 7,
          },
          {
            instruction: 'Subtract 2 on the Ones rod (click green Earth bead down) to reach 5!',
            formula: '12 - 7 = 5',
            highlightRodFromRight: 0,
            highlightBead: 'earth-0',
            expectedValue: 5,
          },
        ],
      };
    case 'family-plus':
      return {
        title: 'Family (+) Tutorial: 6 + 7',
        steps: [
          {
            instruction: 'Set 6 on the Ones rod: move the blue Heaven bead down (5).',
            formula: 'Set 5',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 5,
          },
          {
            instruction: 'Push 1 green Earth bead up to make 6.',
            formula: '5 + 1 = 6',
            highlightRodFromRight: 0,
            highlightBead: 'earth-0',
            expectedValue: 6,
          },
          {
            instruction: 'Use +7 = +10 - 5 + 2. First add +10 on the Tens rod.',
            formula: '+7 = +10 - 5 + 2',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 16,
          },
          {
            instruction: 'Next subtract 5 (blue Heaven bead up).',
            formula: '+7 = +10 - 5 + 2',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 11,
          },
          {
            instruction: 'Finally add +2 (click the red 3rd Earth bead up). 6 + 7 = 13!',
            formula: '6 + 7 = 13',
            highlightRodFromRight: 0,
            highlightBead: 'earth-2',
            expectedValue: 13,
          },
        ],
      };
    case 'family-minus':
      return {
        title: 'Family (-) Tutorial: 13 - 7',
        steps: [
          {
            instruction: 'Set 10 on the Tens rod.',
            formula: 'Set 10',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 10,
          },
          {
            instruction: 'Set 3 on the Ones rod (click the red 3rd Earth bead) to make 13.',
            formula: 'Set 13',
            highlightRodFromRight: 0,
            highlightBead: 'earth-2',
            expectedValue: 13,
          },
          {
            instruction: 'Use -7 = -10 + 5 - 2. Step 1: Subtract 10 on the Tens rod.',
            formula: '-7 = -10 + 5 - 2',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 3,
          },
          {
            instruction: 'Step 2: Add +5 on the Ones rod (blue Heaven bead down).',
            formula: '-7 = -10 + 5 - 2',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 8,
          },
          {
            instruction: 'Step 3: Subtract 2 on the Ones rod (click yellow 2nd Earth bead down). 13 - 7 = 6!',
            formula: '13 - 7 = 6',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 6,
          },
        ],
      };
    case 'multiplication':
      return {
        title: 'Multiplication Tutorial: 24 × 3',
        steps: [
          {
            instruction: 'Multiply tens digit: 20 × 3 = 60. Move the blue Heaven bead down on Tens (50).',
            formula: '20 × 3 = 60',
            highlightRodFromRight: 1,
            highlightBead: 'heaven',
            expectedValue: 50,
          },
          {
            instruction: 'Push 1 green bead up on the Tens rod to complete 60.',
            formula: '60',
            highlightRodFromRight: 1,
            highlightBead: 'earth-0',
            expectedValue: 60,
          },
          {
            instruction: 'Now 4 × 3 = 12. Add +10 on the Tens rod (click yellow bead up -> 70).',
            formula: '4 × 3 = 12 (+10)',
            highlightRodFromRight: 1,
            highlightBead: 'earth-1',
            expectedValue: 70,
          },
          {
            instruction: 'And add +2 on the Ones rod (click yellow bead up). 24 × 3 = 72!',
            formula: '60 + 12 = 72',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 72,
          },
        ],
      };
    case 'division':
      return {
        title: 'Division Tutorial: 96 ÷ 3',
        steps: [
          {
            instruction: 'Tens digit: 9 ÷ 3 = 3. Push 3 Earth beads up on the Tens rod (click red bead).',
            formula: '9 ÷ 3 = 3 (Tens)',
            highlightRodFromRight: 1,
            highlightBead: 'earth-2',
            expectedValue: 30,
          },
          {
            instruction: 'Ones digit: 6 ÷ 3 = 2. Push 2 Earth beads up on the Ones rod (click yellow bead). 96 ÷ 3 = 32!',
            formula: '6 ÷ 3 = 2 (Ones)',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 32,
          },
        ],
      };
    default:
      return {
        title: 'Direct Add/Sub Tutorial: 2 + 5 - 1',
        steps: [
          {
            instruction: 'Start by adding 2 on the Ones rod (click the yellow 2nd Earth bead).',
            formula: '+2 Direct',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 2,
          },
          {
            instruction: 'Add 5 by pulling the blue Heaven bead down to the bar. 2 + 5 = 7!',
            formula: '+5 Direct',
            highlightRodFromRight: 0,
            highlightBead: 'heaven',
            expectedValue: 7,
          },
          {
            instruction: 'Subtract 1 by clicking the yellow 2nd Earth bead down. 7 - 1 = 6!',
            formula: '-1 Direct',
            highlightRodFromRight: 0,
            highlightBead: 'earth-1',
            expectedValue: 6,
          },
        ],
      };
  }
}
