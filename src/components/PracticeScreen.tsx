import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { generateQuestionsForTile, getTutorialSteps } from '../data/curriculum';
import { CategoryDef, LessonStatus, LessonTile, QuestionItem } from '../types/abacus';
import { soundFX } from '../utils/sound';
import { createEmptyRods, RodState, rodsToValue, SorobanAbacus } from './SorobanAbacus';
import { HomeArrowIcon } from './TileIcons';

interface PracticeScreenProps {
  category: CategoryDef;
  tile: LessonTile;
  isFreePlay?: boolean;
  onGoHome: () => void;
  onSaveProgress: (tileId: string, status: LessonStatus, score: number) => void;
  muted: boolean;
  onToggleMute: () => void;
}

export const PracticeScreen: React.FC<PracticeScreenProps> = ({
  category,
  tile,
  isFreePlay = false,
  onGoHome,
  onSaveProgress,
  muted,
  onToggleMute,
}) => {
  const baseRods = tile.rods || 2;
  const [freeRodCount, setFreeRodCount] = useState<number>(4);

  const totalCount = tile.mode === 'mental' ? 10 : 20;
  const [questions, setQuestions] = useState<QuestionItem[]>(() =>
    tile.mode === 'practice' || tile.mode === 'mental'
      ? generateQuestionsForTile(tile, totalCount)
      : []
  );

  const [qIndex, setQIndex] = useState(0);
  const currentQ = questions[qIndex];

  const requiredRods = useMemo(() => {
    if (isFreePlay) return freeRodCount;
    if (tile.mode === 'introduction') return 3;
    if (!currentQ) return baseRods;
    const digitsNeeded = Math.max(baseRods, String(Math.abs(currentQ.answer)).length);
    return Math.min(6, Math.max(2, digitsNeeded));
  }, [isFreePlay, freeRodCount, tile.mode, currentQ, baseRods]);

  const [rods, setRods] = useState<RodState[]>(() => createEmptyRods(requiredRods));

  const [checkedResult, setCheckedResult] = useState<'none' | 'correct' | 'wrong'>('none');
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const tutorial = useMemo(() => getTutorialSteps(category.id), [category.id]);
  const [tutStepIdx, setTutStepIdx] = useState(0);
  const [tutDone, setTutDone] = useState(false);

  const [flashSpeedMs, setFlashSpeedMs] = useState<number>(950);
  const [flashIdx, setFlashIdx] = useState<number>(0);
  const [isFlashing, setIsFlashing] = useState<boolean>(tile.mode === 'mental');
  const [mentalInput, setMentalInput] = useState<string>('');

  useEffect(() => {
    setRods(createEmptyRods(requiredRods));
  }, [requiredRods]);

  const handleResetAbacus = useCallback(() => {
    setRods(createEmptyRods(requiredRods));
    if (tile.mode === 'practice' && checkedResult !== 'none') {
      if (qIndex + 1 >= questions.length) {
        const pct = (score / questions.length) * 100;
        const status: LessonStatus = pct >= 80 ? 'mastered' : 'attempted';
        onSaveProgress(tile.id, status, score);
        setFinished(true);
      } else {
        setQIndex((prev) => prev + 1);
        setCheckedResult('none');
      }
    }
  }, [requiredRods, tile.mode, tile.id, checkedResult, qIndex, questions.length, score, onSaveProgress]);

  const handleCheckPractice = useCallback(() => {
    if (!currentQ || checkedResult !== 'none') return;
    const val = rodsToValue(rods);
    if (val === currentQ.answer) {
      soundFX.playCorrect();
      setCheckedResult('correct');
      setScore((s) => s + 1);
    } else {
      soundFX.playWrong();
      setCheckedResult('wrong');
    }
  }, [currentQ, checkedResult, rods]);

  useEffect(() => {
    if (tile.mode !== 'practice' || isFreePlay || finished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && checkedResult === 'none') {
        handleCheckPractice();
      } else if ((e.key === ' ' || e.key === 'Enter') && checkedResult !== 'none') {
        e.preventDefault();
        soundFX.playReset();
        handleResetAbacus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tile.mode, isFreePlay, finished, checkedResult, handleCheckPractice, handleResetAbacus]);

  useEffect(() => {
    if (tile.mode !== 'tutorial' || tutDone) return;
    const step = tutorial.steps[tutStepIdx];
    if (!step) return;
    if (rodsToValue(rods) === step.expectedValue) {
      const timer = setTimeout(() => {
        soundFX.playCorrect();
        if (tutStepIdx + 1 >= tutorial.steps.length) {
          setTutDone(true);
          onSaveProgress(tile.id, 'mastered', 100);
        } else {
          setTutStepIdx((i) => i + 1);
        }
      }, 340);
      return () => clearTimeout(timer);
    }
  }, [rods, tile.mode, tile.id, tutDone, tutorial.steps, tutStepIdx, onSaveProgress]);

  useEffect(() => {
    if (tile.mode !== 'mental' || !currentQ || !isFlashing || finished) return;
    if (currentQ.displayType === 'multiply' || currentQ.displayType === 'divide') {
      const timer = setTimeout(() => setIsFlashing(false), flashSpeedMs * 1.6);
      return () => clearTimeout(timer);
    }
    if (flashIdx < currentQ.terms.length) {
      const timer = setTimeout(() => {
        if (flashIdx + 1 >= currentQ.terms.length) {
          setIsFlashing(false);
        } else {
          setFlashIdx((i) => i + 1);
        }
      }, flashSpeedMs);
      return () => clearTimeout(timer);
    }
  }, [tile.mode, currentQ, isFlashing, flashIdx, flashSpeedMs, finished]);

  const handleRestartSession = () => {
    setQuestions(generateQuestionsForTile(tile, totalCount));
    setQIndex(0);
    setScore(0);
    setCheckedResult('none');
    setFinished(false);
    setRods(createEmptyRods(requiredRods));
    setMentalInput('');
    setFlashIdx(0);
    setIsFlashing(tile.mode === 'mental');
  };

  const submitMentalAnswer = () => {
    if (!currentQ || checkedResult !== 'none') return;
    const parsed = parseInt(mentalInput, 10);
    if (Number.isNaN(parsed)) return;
    if (parsed === currentQ.answer) {
      soundFX.playCorrect();
      setCheckedResult('correct');
      setScore((s) => s + 1);
    } else {
      soundFX.playWrong();
      setCheckedResult('wrong');
    }
  };

  const nextMentalQuestion = () => {
    if (qIndex + 1 >= questions.length) {
      const pct = (score / questions.length) * 100;
      onSaveProgress(tile.id, pct >= 80 ? 'mastered' : 'attempted', score);
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setCheckedResult('none');
      setMentalInput('');
      setFlashIdx(0);
      setIsFlashing(true);
    }
  };

  return (
    <div className="h-screen w-full relative flex flex-col overflow-hidden bg-[#d1d5db]">
      {/* Authentic Wavy Silver-Gray Background matching Know Abacus practice screenshots */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <defs>
          <pattern id="subtleHoneycomb" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="1.1" fill="rgba(0,0,0,0.035)" />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="#d9dde2" />
        <path
          d="M0,190 C340,90 620,250 980,140 C1220,65 1350,115 1440,85 L1440,900 L0,900 Z"
          fill="#cfd4da"
        />
        <path
          d="M0,330 C300,250 610,410 960,295 C1200,215 1340,290 1440,250 L1440,900 L0,900 Z"
          fill="#c4c9d0"
        />
        <path
          d="M0,690 C380,580 760,770 1120,650 C1280,595 1380,625 1440,605 L1440,900 L0,900 Z"
          fill="#d4d8de"
        />
        <rect width="1440" height="900" fill="url(#subtleHoneycomb)" />
      </svg>

      {/* Minimal Top Bar: Green Home Button top-left + subtle mute top-right */}
      <header className="relative z-10 w-full px-5 sm:px-8 pt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onGoHome}
          title="Back to Menu"
          aria-label="Back to Menu"
          className="glossy-green-btn w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center cursor-pointer shrink-0"
        >
          <HomeArrowIcon className="w-8 h-8 sm:w-9 sm:h-9" />
        </button>

        <div className="flex items-center gap-2">
          {isFreePlay && (
            <div className="flex items-center gap-1 bg-white/80 border border-neutral-400 rounded-lg p-1 shadow-sm">
              {[2, 3, 4, 6].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setFreeRodCount(cnt)}
                  className={`px-2.5 py-1 text-xs font-bold rounded cursor-pointer transition-colors ${
                    freeRodCount === cnt
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {cnt} Rods
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="w-10 h-10 rounded-full bg-white/45 hover:bg-white/80 text-neutral-800 flex items-center justify-center cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="relative z-10 flex-1 w-full px-5 sm:px-10 pb-6 flex flex-col justify-center">
        {/* 1. FINISHED CELEBRATION VIEW */}
        {finished && (
          <div className="max-w-md mx-auto w-full bg-white/95 border-2 border-neutral-900 rounded-2xl shadow-xl p-8 text-center space-y-5">
            <h3 className="font-display text-3xl font-extrabold text-neutral-900">
              {score / totalCount >= 0.8 ? 'Great Job!' : 'Good Effort!'}
            </h3>
            <p className="text-neutral-600 text-sm">
              {category.name} · {tile.label}
            </p>
            <div className="py-4 border-y border-neutral-200">
              <div className="font-hand text-6xl font-bold text-blue-700 tabular-nums">
                {score} / {totalCount}
              </div>
              <p className="text-sm font-semibold text-neutral-700 mt-1">
                Accuracy: {Math.round((score / totalCount) * 100)}%
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRestartSession}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer transition-colors"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="px-5 py-2.5 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold cursor-pointer transition-colors"
              >
                Main Menu
              </button>
            </div>
          </div>
        )}

        {/* 2. FREE PLAY MODE */}
        {!finished && isFreePlay && (
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
            <div className="bg-white/90 border-2 border-neutral-900 rounded-xl p-6 shadow-lg max-w-xs space-y-3">
              <h3 className="font-display text-xl font-bold text-neutral-900">
                Kids Center Abecaus
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Free Soroban mode. Click any bead to slide it toward or away from the silver bar.
              </p>
              <button
                type="button"
                onClick={() => {
                  soundFX.playReset();
                  setRods(createEmptyRods(requiredRods));
                }}
                className="w-full py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Beads
              </button>
            </div>

            <SorobanAbacus
              rods={rods}
              onChange={setRods}
              onReset={() => setRods(createEmptyRods(requiredRods))}
              showValue={true}
            />
          </div>
        )}

        {/* 3. INTRODUCTION GUIDE MODE */}
        {!finished && !isFreePlay && tile.mode === 'introduction' && (
          <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
            <div className="bg-white/95 border-2 border-neutral-900 rounded-xl p-6 shadow-lg max-w-md space-y-3.5">
              <h3 className="font-display text-2xl font-extrabold text-neutral-900">
                Know Your Soroban
              </h3>
              <div className="space-y-2 text-sm text-neutral-800 leading-relaxed">
                <p>
                  <strong>1. Reckoning Bar:</strong> Beads only count when pushed{' '}
                  <em>touching</em> the silver center bar.
                </p>
                <p>
                  <strong>2. Unit Dot:</strong> The black dot marks the <strong>Ones</strong> rod.
                </p>
                <p>
                  <strong>3. Heaven Bead (Blue):</strong> Top bead equals <strong>5</strong>.
                </p>
                <p>
                  <strong>4. Earth Beads:</strong> Four bottom beads equal <strong>1</strong> each.
                </p>
              </div>
              <div className="p-3 bg-neutral-100 rounded-lg border border-neutral-300 text-center">
                <span className="font-hand text-4xl font-bold text-blue-700 tabular-nums">
                  {rodsToValue(rods)}
                </span>
              </div>
            </div>

            <SorobanAbacus
              rods={rods}
              onChange={setRods}
              onReset={() => setRods(createEmptyRods(requiredRods))}
              showValue={true}
            />
          </div>
        )}

        {/* 4. TUTORIAL MODE */}
        {!finished && !isFreePlay && tile.mode === 'tutorial' && (
          <div className="flex flex-col lg:flex-row items-center justify-around gap-8">
            <div className="max-w-md w-full bg-white/95 border-2 border-neutral-900 rounded-xl p-6 shadow-lg space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-500 uppercase tracking-wide">
                <span>{tutorial.title}</span>
                {!tutDone && (
                  <span>
                    Step {tutStepIdx + 1} / {tutorial.steps.length}
                  </span>
                )}
              </div>

              {!tutDone ? (
                <>
                  {tutorial.steps[tutStepIdx]?.formula && (
                    <div className="inline-block px-3 py-1 bg-white border-2 border-black shadow-sm font-bold text-lg text-neutral-950">
                      {tutorial.steps[tutStepIdx].formula}
                    </div>
                  )}
                  <p className="text-lg font-semibold text-neutral-900 leading-snug">
                    {tutorial.steps[tutStepIdx]?.instruction}
                  </p>
                </>
              ) : (
                <div className="space-y-4">
                  <h4 className="font-display text-2xl font-bold text-green-700">
                    Tutorial Complete!
                  </h4>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setTutStepIdx(0);
                        setTutDone(false);
                        setRods(createEmptyRods(requiredRods));
                      }}
                      className="px-4 py-2 rounded-lg bg-neutral-200 hover:bg-neutral-300 font-semibold text-sm text-neutral-900 cursor-pointer"
                    >
                      Replay
                    </button>
                    <button
                      type="button"
                      onClick={onGoHome}
                      className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 font-semibold text-sm text-white cursor-pointer"
                    >
                      Back to Menu
                    </button>
                  </div>
                </div>
              )}
            </div>

            <SorobanAbacus
              rods={rods}
              onChange={setRods}
              onReset={() => {
                setRods(createEmptyRods(requiredRods));
                setTutStepIdx(0);
                setTutDone(false);
              }}
              showValue={true}
              highlightRodFromRight={
                tutDone ? undefined : tutorial.steps[tutStepIdx]?.highlightRodFromRight
              }
              highlightBead={tutDone ? undefined : tutorial.steps[tutStepIdx]?.highlightBead}
            />
          </div>
        )}

        {/* 5. MENTAL (FLASH ANZAN) MODE */}
        {!finished && !isFreePlay && tile.mode === 'mental' && currentQ && (
          <div className="max-w-xl mx-auto w-full flex flex-col items-center gap-6">
            <div className="flex items-center gap-2 bg-white/85 border border-neutral-400 rounded-lg p-1 shadow-sm">
              {[
                { label: 'Slow', ms: 1400 },
                { label: 'Medium', ms: 950 },
                { label: 'Fast', ms: 600 },
              ].map((sp) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setFlashSpeedMs(sp.ms)}
                  className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                    flashSpeedMs === sp.ms
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>

            <div className="w-full bg-white/95 border-2 border-neutral-900 rounded-2xl shadow-lg p-8 text-center min-h-[200px] flex flex-col items-center justify-center">
              {isFlashing ? (
                <div className="font-hand text-7xl font-bold text-neutral-950 tabular-nums">
                  {currentQ.displayType === 'multiply'
                    ? `${currentQ.terms[0]} × ${currentQ.terms[1]}`
                    : currentQ.displayType === 'divide'
                      ? `${currentQ.terms[0]} ÷ ${currentQ.terms[1]}`
                      : currentQ.terms[flashIdx] > 0 && flashIdx > 0
                        ? `+${currentQ.terms[flashIdx]}`
                        : currentQ.terms[flashIdx]}
                </div>
              ) : (
                <div className="w-full space-y-4">
                  <div className="font-hand text-5xl font-bold text-neutral-950 min-h-[56px] tabular-nums">
                    {mentalInput || '?'}
                  </div>

                  {checkedResult === 'none' ? (
                    <>
                      <div className="grid grid-cols-3 gap-2 max-w-[240px] mx-auto">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() =>
                              setMentalInput((v) => (v.length < 5 ? v + String(d) : v))
                            }
                            className="py-2.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 border border-neutral-400 font-bold text-xl cursor-pointer"
                          >
                            {d}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setMentalInput('')}
                          className="py-2.5 rounded-lg bg-neutral-200 hover:bg-neutral-300 border border-neutral-400 font-bold text-sm cursor-pointer"
                        >
                          Clear
                        </button>
                        <button
                          type="button"
                          onClick={() => setMentalInput((v) => (v.length < 5 ? v + '0' : v))}
                          className="py-2.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 border border-neutral-400 font-bold text-xl cursor-pointer"
                        >
                          0
                        </button>
                        <button
                          type="button"
                          onClick={submitMentalAnswer}
                          className="py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold text-sm cursor-pointer"
                        >
                          Check
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFlashIdx(0);
                          setIsFlashing(true);
                        }}
                        className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        Replay Flash
                      </button>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <p
                        className={`text-lg font-bold ${
                          checkedResult === 'correct' ? 'text-green-700' : 'text-red-600'
                        }`}
                      >
                        {checkedResult === 'correct'
                          ? 'Correct!'
                          : `Answer: ${currentQ.answer}`}
                      </p>
                      <button
                        type="button"
                        onClick={nextMentalQuestion}
                        className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold cursor-pointer"
                      >
                        Next Question
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="text-2xl font-medium text-neutral-900 tabular-nums">
              {qIndex + 1}/{questions.length}
            </div>
          </div>
        )}

        {/* 6. STANDARD PRACTICE MODE — Exact Match to Know Abacus Screenshots */}
        {!finished && !isFreePlay && tile.mode === 'practice' && currentQ && (
          <div className="relative flex-1 flex flex-col md:flex-row items-center justify-between gap-6 py-2 max-w-[1160px] w-full mx-auto">
            {/* Left Zone: Formula Card + Bottom-left Counter (1/20) & X / ✓ */}
            <div className="w-full md:w-[200px] flex md:flex-col items-center md:items-start justify-between md:h-full md:py-10 shrink-0">
              <div className="hidden md:block" />

              {currentQ.hintFormula ? (
                <div className="bg-white border-[3px] border-black shadow-[2px_3px_0_rgba(0,0,0,0.35)] px-3 py-1.5 text-lg sm:text-xl font-bold text-black whitespace-pre-line text-center leading-snug">
                  {currentQ.hintFormula}
                </div>
              ) : (
                <div />
              )}

              <div className="flex flex-col items-start gap-2">
                <span className="text-2xl sm:text-3xl font-normal text-black tabular-nums">
                  {qIndex + 1}/{questions.length}
                </span>
              </div>
            </div>

            {/* Center Zone: Vertical Stacked Problem */}
            <div className="flex flex-col items-center justify-center min-w-[180px]">
              {currentQ.displayType === 'counting' && (
                <div className="flex flex-col items-center">
                  <div className="font-hand text-7xl font-bold text-black tabular-nums">
                    {currentQ.terms[0]}
                  </div>
                  <div className="w-40 h-3.5 bg-[#9ca3af] mt-3" />
                </div>
              )}

              {currentQ.displayType === 'stack' && (
                <div className="flex flex-col items-end">
                  {currentQ.terms.map((term, idx) => (
                    <div
                      key={idx}
                      className="font-hand text-6xl sm:text-7xl font-bold text-black leading-[1.05] tabular-nums"
                    >
                      {term}
                    </div>
                  ))}
                  <div className="w-40 h-3.5 bg-[#9ca3af] mt-2 mb-2" />
                  <div className="h-16 flex items-center justify-end">
                    {checkedResult !== 'none' && (
                      <span className="font-hand text-6xl sm:text-7xl font-bold leading-none text-black tabular-nums">
                        {currentQ.answer}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {currentQ.displayType === 'multiply' && (
                <div className="flex flex-col items-end">
                  <div className="font-hand text-6xl sm:text-7xl font-bold text-black leading-[1.08] tabular-nums">
                    {currentQ.terms[0]}
                  </div>
                  <div className="font-hand text-6xl sm:text-7xl font-bold text-black leading-[1.08] tabular-nums">
                    × {currentQ.terms[1]}
                  </div>
                  <div className="w-44 h-3.5 bg-[#9ca3af] mt-2 mb-2" />
                  <div className="h-16 flex items-center justify-end">
                    {checkedResult !== 'none' && (
                      <span className="font-hand text-6xl sm:text-7xl font-bold leading-none text-black tabular-nums">
                        {currentQ.answer}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {currentQ.displayType === 'divide' && (
                <div className="flex flex-col items-center">
                  <div className="font-hand text-5xl sm:text-6xl font-bold text-black leading-[1.12] tabular-nums">
                    {currentQ.terms[0]} ÷ {currentQ.terms[1]}
                  </div>
                  <div className="w-44 h-3.5 bg-[#9ca3af] mt-3 mb-2" />
                  <div className="h-16 flex items-center justify-center">
                    {checkedResult !== 'none' && (
                      <span className="font-hand text-6xl sm:text-7xl font-bold leading-none text-black tabular-nums">
                        {currentQ.answer}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Zone: Authentic Soroban Abacus */}
            <div className="flex flex-col items-center">
              <SorobanAbacus
                rods={rods}
                onChange={setRods}
                onReset={handleResetAbacus}
                onCheck={handleCheckPractice}
                canCheck={checkedResult === 'none'}
                needsReset={checkedResult !== 'none'}
                showValue={true}
                disabled={checkedResult !== 'none'}
              />
            </div>

            {/* Very bottom-left red X or green Check icon matching Screenshot 3 */}
            {checkedResult === 'wrong' && (
              <X
                className="fixed bottom-3 left-3 w-8 h-8 text-red-600 stroke-[4] drop-shadow-sm pointer-events-none"
                aria-label="Incorrect"
              />
            )}
            {checkedResult === 'correct' && (
              <Check
                className="fixed bottom-3 left-3 w-8 h-8 text-green-600 stroke-[4] drop-shadow-sm pointer-events-none"
                aria-label="Correct"
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
};
