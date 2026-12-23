import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { story } from './data/story';
import ChapterNav from './components/ChapterNav';
import { PressedFlowerCorner } from './components/BotanicalDecor';
import Chapter01FirstHello from './chapters/Chapter01FirstHello';
import Chapter02Apology from './chapters/Chapter02Apology';
import Chapter03Origin from './chapters/Chapter03Origin';
import Chapter04Memories from './chapters/Chapter04Memories';
import Chapter05LittleThings from './chapters/Chapter05LittleThings';
import Chapter06TurnBackTime from './chapters/Chapter06TurnBackTime';
import Chapter07Letter from './chapters/Chapter07Letter';
import Chapter08Finale from './chapters/Chapter08Finale';

const TOTAL_CHAPTERS = story.chapters.length;

export default function App() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const isDark = chapterIndex === TOTAL_CHAPTERS - 1;

  const goTo = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(idx, TOTAL_CHAPTERS - 1));
    setChapterIndex(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goNext = useCallback(() => goTo(chapterIndex + 1), [chapterIndex, goTo]);
  const goPrev = useCallback(() => goTo(chapterIndex - 1), [chapterIndex, goTo]);

  // Keyboard navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if a modal dialog (lightbox) or input is open
      if (document.querySelector('[role="dialog"]')) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  // Gentle mobile horizontal swipe navigation (ignored on photo carousel / buttons)
  const handleTouchStart = (e) => {
    if (document.querySelector('[role="dialog"]')) return;
    // Allow Chapter 4's mobile carousel to handle its own horizontal swipe
    if (chapterIndex === 3) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const renderChapter = () => {
    switch (chapterIndex) {
      case 0:
        return <Chapter01FirstHello onNext={goNext} />;
      case 1:
        return <Chapter02Apology onNext={goNext} />;
      case 2:
        return <Chapter03Origin onNext={goNext} />;
      case 3:
        return <Chapter04Memories onNext={goNext} />;
      case 4:
        return <Chapter05LittleThings onNext={goNext} />;
      case 5:
        return <Chapter06TurnBackTime onNext={goNext} />;
      case 6:
        return <Chapter07Letter onNext={goNext} />;
      case 7:
        return (
          <Chapter08Finale
            onReplay={() => goTo(0)}
            onGoToGallery={() => goTo(3)}
          />
        );
      default:
        return <Chapter01FirstHello onNext={goNext} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`paper-texture min-h-[100svh] w-full overflow-x-hidden transition-colors duration-1000 relative ${
          isDark
            ? 'bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-700 text-ivory-50'
            : 'bg-ivory-100 text-ink'
        }`}
      >
        {/* Subtle watercolor wash in light mode */}
        {!isDark && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              background:
                'radial-gradient(ellipse at 12% 18%, rgba(240,220,225,0.42) 0%, transparent 48%), radial-gradient(ellipse at 88% 82%, rgba(230,224,238,0.42) 0%, transparent 50%), radial-gradient(ellipse at 80% 10%, rgba(245,239,227,0.5) 0%, transparent 42%)',
            }}
          />
        )}

        {/* Delicate Pressed Botanical Corners */}
        <PressedFlowerCorner position="top-left" tone={isDark ? 'dark' : 'light'} />
        <PressedFlowerCorner position="bottom-right" tone={isDark ? 'dark' : 'light'} />

        {/* Subtle Floating Chapter Navigation & Music Control */}
        <ChapterNav
          currentIndex={chapterIndex}
          onSelect={goTo}
          onPrev={goPrev}
          onNext={goNext}
          dark={isDark}
        />

        {/* Active Chapter Stage */}
        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={story.chapters[chapterIndex].id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {renderChapter()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
