import { useEffect, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { CATEGORIES } from './data/curriculum';
import { CategoryDef, CategoryId, LessonStatus, LessonTile, ProgressMap } from './types/abacus';
import { soundFX } from './utils/sound';

const PROGRESS_STORAGE_KEY = 'kids_center_abecaus_progress_v1';

export default function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId>('little-minus');
  const [activeSession, setActiveSession] = useState<{
    category: CategoryDef;
    tile: LessonTile;
    isFreePlay?: boolean;
  } | null>(null);
  const [muted, setMuted] = useState(false);

  const [progress, setProgress] = useState<ProgressMap>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ProgressMap) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    soundFX.muted = muted;
  }, [muted]);

  const handleSaveProgress = (tileId: string, status: LessonStatus, score: number) => {
    setProgress((prev) => {
      const existing = prev[tileId];
      // Never downgrade a mastered lesson to attempted
      const finalStatus: LessonStatus =
        existing?.status === 'mastered' ? 'mastered' : status;
      const bestScore = Math.max(existing?.bestScore || 0, score);
      const next = { ...prev, [tileId]: { status: finalStatus, bestScore } };
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  if (activeSession) {
    return (
      <PracticeScreen
        category={activeSession.category}
        tile={activeSession.tile}
        isFreePlay={activeSession.isFreePlay}
        onGoHome={() => setActiveSession(null)}
        onSaveProgress={handleSaveProgress}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
      />
    );
  }

  return (
    <HomeScreen
      selectedCategoryId={selectedCategoryId}
      onSelectCategory={setSelectedCategoryId}
      onSelectTile={(category, tile) => setActiveSession({ category, tile })}
      onOpenFreeAbacus={() =>
        setActiveSession({
          category: CATEGORIES[0],
          tile: {
            id: 'free-play',
            label: 'Free Abacus',
            icon: 'abacus-num',
            mode: 'practice',
            rods: 4,
            ruleKey: 'free',
          },
          isFreePlay: true,
        })
      }
      progress={progress}
      muted={muted}
      onToggleMute={() => setMuted((m) => !m)}
    />
  );
}
