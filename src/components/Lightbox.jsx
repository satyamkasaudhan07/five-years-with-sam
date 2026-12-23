import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ photos, activeIndex, onClose, onChangeIndex }) {
  const touchStartX = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 45) {
      if (dx < 0) onChangeIndex((activeIndex + 1) % photos.length);
      else onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${activeIndex + 1} of ${photos.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-900/92 backdrop-blur-md p-3 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between text-ivory-100/85 mb-3"
          >
            <span className="font-sans text-xs tracking-widest uppercase tabular-nums">
              {activeIndex + 1} / {photos.length}
              {photo.displayDate ? ` · ${photo.displayDate}` : ''}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen photo"
              className="rounded-full p-2 bg-ivory-100/10 hover:bg-ivory-100/20 text-ivory-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Photo */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex items-center justify-center w-full max-w-4xl flex-1 min-h-0"
          >
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="hidden sm:flex items-center justify-center rounded-full p-2.5 bg-ivory-100/10 hover:bg-ivory-100/20 text-ivory-50 transition-colors mr-3 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center max-h-full max-w-full"
              >
                <div className="bg-ivory-50 p-2 sm:p-3 rounded-sm shadow-2xl max-h-[70vh] flex items-center justify-center">
                  <img
                    src={photo.src}
                    alt={photo.caption || photo.displayDate || 'Memory photograph'}
                    className="max-h-[64vh] max-w-[84vw] sm:max-w-[70vw] w-auto h-auto object-contain"
                  />
                </div>
                <div className="mt-4 text-center max-w-xl px-2">
                  <p className="font-hand text-xl sm:text-2xl text-ivory-50 leading-snug">
                    {photo.caption}
                  </p>
                  {photo.note && (
                    <p className="font-body text-xs sm:text-sm text-ivory-100/65 italic mt-1">
                      {photo.note}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
              aria-label="Next photo"
              className="hidden sm:flex items-center justify-center rounded-full p-2.5 bg-ivory-100/10 hover:bg-ivory-100/20 text-ivory-50 transition-colors ml-3 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Prev/Next buttons */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex sm:hidden items-center gap-6 mt-3"
          >
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="rounded-full px-4 py-2 bg-ivory-100/10 text-ivory-50 text-xs font-sans flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
              aria-label="Next photo"
              className="rounded-full px-4 py-2 bg-ivory-100/10 text-ivory-50 text-xs font-sans flex items-center gap-1"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
