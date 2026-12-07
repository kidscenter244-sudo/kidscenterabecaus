import React from 'react';
import { soundFX } from '../utils/sound';

export interface RodState {
  heaven: boolean; // true = down (5), false = up (0)
  earth: number; // 0..4 beads pushed up to reckoning beam
}

interface SorobanAbacusProps {
  rods: RodState[];
  onChange: (nextRods: RodState[]) => void;
  onReset: () => void;
  onCheck?: () => void;
  canCheck?: boolean;
  needsReset?: boolean;
  showValue?: boolean;
  highlightRodFromRight?: number;
  highlightBead?: 'heaven' | 'earth-0' | 'earth-1' | 'earth-2' | 'earth-3';
  disabled?: boolean;
}

export function rodsToValue(rods: RodState[]): number {
  let total = 0;
  for (let i = 0; i < rods.length; i++) {
    const power = Math.pow(10, rods.length - 1 - i);
    const digit = (rods[i].heaven ? 5 : 0) + rods[i].earth;
    total += digit * power;
  }
  return total;
}

export function createEmptyRods(count: number): RodState[] {
  return Array.from({ length: count }, () => ({ heaven: false, earth: 0 }));
}

const EARTH_BEAD_COLORS = [
  { id: 'green', top: '#65e83a', mid: '#26b80e', bot: '#127305' },
  { id: 'yellow', top: '#fef04b', mid: '#e5c100', bot: '#9e8100' },
  { id: 'red', top: '#f85454', mid: '#cc0c0c', bot: '#7a0404' },
  { id: 'cyan', top: '#5eeeff', mid: '#00bcd4', bot: '#007382' },
];

export const SorobanAbacus: React.FC<SorobanAbacusProps> = ({
  rods,
  onChange,
  onReset,
  onCheck,
  canCheck = false,
  needsReset = false,
  showValue = true,
  highlightRodFromRight,
  highlightBead,
  disabled = false,
}) => {
  const value = rodsToValue(rods);
  const rodCount = rods.length;

  const rodWidthClass = rodCount >= 4 ? 'w-16 sm:w-20' : rodCount === 3 ? 'w-20 sm:w-24' : 'w-24 sm:w-28';
  const beadW = rodCount >= 4 ? 58 : rodCount === 3 ? 68 : 80;
  const beadH = rodCount >= 4 ? 28 : 33;

  const toggleHeaven = (rodIndex: number) => {
    if (disabled) return;
    soundFX.playBeadClick();
    const next = rods.map((r, idx) => (idx === rodIndex ? { ...r, heaven: !r.heaven } : r));
    onChange(next);
  };

  const clickEarth = (rodIndex: number, beadIdx: number) => {
    if (disabled) return;
    soundFX.playBeadClick();
    const currentEarth = rods[rodIndex].earth;
    const nextEarth = beadIdx < currentEarth ? beadIdx : beadIdx + 1;
    const next = rods.map((r, idx) => (idx === rodIndex ? { ...r, earth: nextEarth } : r));
    onChange(next);
  };

  return (
    <div className="relative inline-flex flex-col items-end select-none">
      {/* Top Action Pegs sitting flush on top of the black frame (matching Know Abacus) */}
      <div className="flex items-end justify-between w-full pr-8 pl-2 mb-[-1px] z-10 h-7">
        {/* Left Peg: Green Check button (hides after checking, exact match to screenshot 3) */}
        {canCheck ? (
          <button
            type="button"
            onClick={() => {
              if (onCheck) onCheck();
            }}
            title="Check Answer (Enter)"
            aria-label="Check Answer"
            className="h-7 w-9 border-x border-t border-black cursor-pointer hover:brightness-110 active:translate-y-0.5 transition-all"
            style={{
              background: 'linear-gradient(90deg, #062b06 0%, #16a34a 35%, #4ade80 50%, #15803d 70%, #052e16 100%)',
            }}
          />
        ) : (
          <div className="w-9 h-7" />
        )}

        {/* Right Peg: Black Reset Button */}
        <button
          type="button"
          onClick={() => {
            soundFX.playReset();
            onReset();
          }}
          title="Reset Abacus (Space)"
          aria-label="Reset Abacus"
          className="h-7 w-9 border-x border-t border-black cursor-pointer hover:brightness-125 active:translate-y-0.5 transition-all"
          style={{
            background: 'linear-gradient(90deg, #0a0a0a 0%, #525252 38%, #737373 50%, #262626 78%, #0a0a0a 100%)',
          }}
        />
      </div>

      {/* Main C-shaped Soroban Frame */}
      <div className="relative flex">
        <div className="flex flex-col">
          {/* Top Black Beam with Value Display */}
          <div className="h-9 bg-gradient-to-b from-neutral-800 via-neutral-950 to-black flex items-center justify-center px-4 border-t border-neutral-600 shadow-md">
            <span className="font-hand text-2xl font-bold italic text-white tracking-wider tabular-nums">
              {showValue ? value : '?'}
            </span>
          </div>

          {/* Rods Container */}
          <div className="relative flex items-stretch bg-transparent">
            {rods.map((rod, rIdx) => {
              const fromRight = rodCount - 1 - rIdx;
              const isUnitRod = fromRight % 3 === 0;
              const isRodHighlighted = highlightRodFromRight === fromRight;

              return (
                <div
                  key={rIdx}
                  className={`relative flex flex-col items-center ${rodWidthClass} h-[304px]`}
                >
                  {/* Vertical Metallic Rod */}
                  <div
                    className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-3.5"
                    style={{
                      background:
                        'linear-gradient(90deg, #171717 0%, #737373 42%, #d4d4d4 52%, #525252 75%, #171717 100%)',
                    }}
                  />

                  {/* Upper Deck (Heaven Bead) */}
                  <div className="relative w-full h-[84px] flex justify-center">
                    <button
                      type="button"
                      onClick={() => toggleHeaven(rIdx)}
                      aria-label={`Rod ${fromRight + 1} heaven bead (value 5)`}
                      style={{
                        transform: rod.heaven ? 'translateY(42px)' : 'translateY(4px)',
                        transition: 'transform 125ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      className={`absolute top-0 z-20 cursor-pointer focus:outline-none ${
                        isRodHighlighted && highlightBead === 'heaven'
                          ? 'ring-4 ring-amber-400 rounded-full animate-pulse'
                          : ''
                      }`}
                    >
                      <SorobanBeadSVG
                        width={beadW}
                        height={beadH}
                        topColor="#2563eb"
                        midColor="#1d4ed8"
                        botColor="#172554"
                        gradId={`heaven-${rIdx}`}
                      />
                    </button>
                  </div>

                  {/* Reckoning Silver Beam Segment */}
                  <div
                    className="relative z-10 w-full h-7 flex items-center justify-center shadow-md"
                    style={{
                      background:
                        'linear-gradient(180deg, #d1d5db 0%, #e5e7eb 35%, #9ca3af 80%, #6b7280 100%)',
                    }}
                  >
                    {isUnitRod && (
                      <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-neutral-500 via-neutral-900 to-black border border-neutral-800 shadow-inner" />
                    )}
                  </div>

                  {/* Lower Deck (4 Earth Beads) */}
                  <div className="relative w-full h-[192px] flex justify-center">
                    {[0, 1, 2, 3].map((bIdx) => {
                      const isUp = bIdx < rod.earth;
                      const step = beadH + 1;
                      const upY = 4 + bIdx * step;
                      const downY = 188 - (4 - bIdx) * step;
                      const colors = EARTH_BEAD_COLORS[bIdx];
                      const isBeadHighlighted =
                        isRodHighlighted && highlightBead === `earth-${bIdx}`;

                      return (
                        <button
                          key={bIdx}
                          type="button"
                          onClick={() => clickEarth(rIdx, bIdx)}
                          aria-label={`Rod ${fromRight + 1} earth bead ${bIdx + 1}`}
                          style={{
                            transform: `translateY(${isUp ? upY : downY}px)`,
                            transition: 'transform 125ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                          className={`absolute top-0 z-20 cursor-pointer focus:outline-none ${
                            isBeadHighlighted ? 'ring-4 ring-amber-400 rounded-full animate-pulse' : ''
                          }`}
                        >
                          <SorobanBeadSVG
                            width={beadW}
                            height={beadH}
                            topColor={colors.top}
                            midColor={colors.mid}
                            botColor={colors.bot}
                            gradId={`earth-${rIdx}-${bIdx}`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Black Beam ("Reset to continue" after checking) */}
          <button
            type="button"
            onClick={() => {
              if (needsReset) {
                soundFX.playReset();
                onReset();
              }
            }}
            disabled={!needsReset}
            className={`h-9 bg-gradient-to-b from-neutral-900 via-black to-neutral-950 flex items-center justify-center px-3 border-b border-neutral-700 transition-colors ${
              needsReset ? 'cursor-pointer hover:bg-neutral-800' : 'cursor-default'
            }`}
          >
            {needsReset ? (
              <span className="text-white text-base font-medium tracking-wide">
                Reset to continue
              </span>
            ) : (
              <span className="sr-only">Abacus base</span>
            )}
          </button>
        </div>

        {/* Right Side Angled Black Frame Spine */}
        <div
          className="w-8 sm:w-9 bg-gradient-to-r from-neutral-950 via-neutral-700 to-black border-y border-r border-neutral-800 shadow-xl"
          style={{
            clipPath: 'polygon(0 0, 58% 0, 100% 6%, 100% 94%, 58% 100%, 0 100%)',
          }}
        />
      </div>
    </div>
  );
};

interface BeadProps {
  width: number;
  height: number;
  topColor: string;
  midColor: string;
  botColor: string;
  gradId: string;
}

const SorobanBeadSVG: React.FC<BeadProps> = ({
  width,
  height,
  topColor,
  midColor,
  botColor,
  gradId,
}) => {
  const w = width;
  const h = height;
  const sideInset = Math.round(w * 0.25);

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)]">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="50%" stopColor={midColor} />
          <stop offset="100%" stopColor={botColor} />
        </linearGradient>
      </defs>
      <polygon
        points={`${sideInset},1.5 ${w - sideInset},1.5 ${w - 2},${h / 2} ${w - sideInset},${h - 1.5} ${sideInset},${h - 1.5} 2,${h / 2}`}
        fill={`url(#${gradId})`}
        stroke="#0a0a0a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1={sideInset + 2}
        y1={h * 0.34}
        x2={w - sideInset - 2}
        y2={h * 0.34}
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
};
