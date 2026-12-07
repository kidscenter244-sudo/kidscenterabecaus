import React, { useRef } from 'react';
import { BookOpen, Volume2, VolumeX } from 'lucide-react';
import { CATEGORIES } from '../data/curriculum';
import { CategoryDef, CategoryId, LessonTile, ProgressMap } from '../types/abacus';
import {
  BrandLogoAbacusIcon,
  MentalHeadIcon,
  PlayTriangleIcon,
  ReviewChecklistIcon,
  SidebarAbacusIcon,
  TutorialCapIcon,
} from './TileIcons';

interface HomeScreenProps {
  selectedCategoryId: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  onSelectTile: (category: CategoryDef, tile: LessonTile) => void;
  onOpenFreeAbacus: () => void;
  progress: ProgressMap;
  muted: boolean;
  onToggleMute: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onSelectTile,
  onOpenFreeAbacus,
  progress,
  muted,
  onToggleMute,
}) => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const activeCategory = CATEGORIES.find((c) => c.id === selectedCategoryId) || CATEGORIES[2];

  const scrollSidebarDown = () => {
    if (sidebarRef.current) {
      const el = sidebarRef.current;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 8) {
        el.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ top: 120, behavior: 'smooth' });
      }
    }
  };

  return (
    <div
      className="h-screen w-full relative flex flex-col overflow-hidden"
      style={{
        backgroundImage: `repeating-linear-gradient(-45deg, ${activeCategory.stripeColorA} 0px, ${activeCategory.stripeColorA} 76px, ${activeCategory.stripeColorB} 76px, ${activeCategory.stripeColorB} 152px)`,
      }}
    >
      {/* Mottled stone texture matching Know Abacus background */}
      <div className="absolute inset-0 stripe-texture pointer-events-none" />

      {/* Top Header Row matching Know Abacus */}
      <header className="relative z-10 w-full px-4 sm:px-6 pt-3 pb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onOpenFreeAbacus}
          title="Open Free Abacus"
          className="glossy-green-btn w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center cursor-pointer shrink-0"
        >
          <BrandLogoAbacusIcon className="w-10 h-10 sm:w-11 sm:h-11" />
        </button>

        <h1 className="abecaus-title text-3xl sm:text-5xl md:text-[54px] text-center leading-none whitespace-nowrap">
          Kids Center Abecaus
        </h1>

        <button
          type="button"
          onClick={onToggleMute}
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          className="w-10 h-10 rounded-full bg-white/30 hover:bg-white/60 text-white hover:text-neutral-900 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </header>

      {/* Main Split Body: Left Category Rail + Right Lesson Tiles Grid */}
      <main className="relative z-10 flex-1 w-full px-4 sm:px-6 pb-2 flex flex-col md:flex-row gap-5 md:gap-7 overflow-hidden">
        {/* Left Category Menu matching screenshots 1, 3, 4 */}
        <aside className="relative w-full md:w-[275px] shrink-0 flex flex-col max-h-[210px] md:max-h-full pb-2">
          <div
            ref={sidebarRef}
            className="flex-1 overflow-y-auto no-scrollbar space-y-[3px]"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`relative w-full flex items-center gap-3 px-3 py-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-b from-white to-neutral-100 text-black font-semibold shadow-sm'
                      : 'bg-gradient-to-b from-white/90 to-neutral-200/85 hover:from-white hover:to-neutral-100 text-neutral-900 font-medium'
                  }`}
                >
                  <span className="w-8 h-8 flex items-center justify-center shrink-0">
                    {cat.sidebarIcon === 'abacus' && <SidebarAbacusIcon className="w-7 h-7" />}
                    {cat.sidebarIcon === 'multiply' && (
                      <span className="font-hand text-2xl font-bold leading-none text-black">
                        Xx
                      </span>
                    )}
                    {cat.sidebarIcon === 'divide' && (
                      <span className="text-3xl font-black leading-none text-black">÷</span>
                    )}
                    {cat.sidebarIcon === 'book' && (
                      <BookOpen className="w-7 h-7 text-black stroke-[2.2]" />
                    )}
                  </span>
                  <span className="text-[18px] sm:text-[19px] leading-tight truncate pr-4">
                    {cat.name}
                  </span>

                  {/* Active right-edge triangle pointer matching screenshots */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[10px] border-y-transparent border-l-[14px] border-l-black"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom overlaid downward scroll arrow matching screenshots */}
          <button
            type="button"
            onClick={scrollSidebarDown}
            aria-label="Scroll categories"
            className="hidden md:flex items-center justify-center absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-5 cursor-pointer hover:scale-110 transition-transform"
          >
            <svg viewBox="0 0 24 16" className="w-6 h-4 drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
              <polygon points="2,2 22,2 12,14" fill="#0a0a0a" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          </button>
        </aside>

        {/* Right Lesson Tiles Grid (6 columns matching Know Abacus) */}
        <section className="flex-1 overflow-y-auto no-scrollbar pt-1 pb-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4 max-w-[920px]">
            {activeCategory.tiles.map((tile) => {
              const status = progress[tile.id]?.status || 'none';
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => onSelectTile(activeCategory, tile)}
                  className="abecaus-tile relative w-full aspect-square rounded-xl flex flex-col items-center justify-between p-2.5 cursor-pointer text-neutral-900"
                >
                  {/* Progress status orb (middle-left like Know Abacus) */}
                  {status !== 'none' && (
                    <span
                      title={status === 'mastered' ? 'Mastered (80%+)' : 'Practiced'}
                      className={`absolute left-2.5 top-[58%] -translate-y-1/2 w-5 h-5 rounded-full border border-neutral-800/60 ${
                        status === 'mastered' ? 'orb-green' : 'orb-yellow'
                      }`}
                    />
                  )}

                  {/* Top / Center Visual */}
                  <div className="flex-1 w-full flex items-center justify-center">
                    {tile.icon === 'tutorial' && <TutorialCapIcon className="w-16 h-16" />}
                    {tile.icon === 'review' && <ReviewChecklistIcon className="w-14 h-14" />}
                    {tile.icon === 'random-plus' && <PlayTriangleIcon className="w-14 h-14" />}
                    {tile.icon === 'play' && <PlayTriangleIcon className="w-14 h-14" />}
                    {tile.icon === 'random-mix' && (
                      <PlayTriangleIcon className="w-14 h-14" withOps />
                    )}
                    {tile.icon === 'mental' && <MentalHeadIcon className="w-16 h-16" />}
                    {tile.icon === 'book' && (
                      <BookOpen className="w-14 h-14 text-neutral-900 stroke-[2]" />
                    )}
                    {tile.icon === 'formula' && (
                      <span className="font-hand text-[22px] sm:text-[24px] font-bold tracking-tight text-neutral-950 leading-none text-center">
                        {tile.formulaTop}
                      </span>
                    )}
                  </div>

                  {/* Bottom Label (clean upright regular/medium sans-serif matching screenshots) */}
                  <span className="text-[17px] sm:text-[18px] font-medium text-neutral-900 leading-none pb-0.5 truncate max-w-full">
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
