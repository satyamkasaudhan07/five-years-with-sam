import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MailOpen, Mail } from 'lucide-react';
import { story } from '../data/story';
import { HandDrawnHeart } from '../components/BotanicalDecor';

export default function Chapter05LittleThings({ onNext }) {
  const [openIds, setOpenIds] = useState([]);

  const toggleNote = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openAll = () => {
    if (openIds.length === story.littleThings.notes.length) {
      setOpenIds([]);
    } else {
      setOpenIds(story.littleThings.notes.map((n) => n.id));
    }
  };

  const allOpened = openIds.length === story.littleThings.notes.length;

  return (
    <section
      aria-label="Chapter 5: The Little Things"
      className="relative min-h-[100svh] flex flex-col items-center px-5 pt-24 pb-28"
    >
      <div className="relative z-20 w-full max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-lavender-muted mb-2"
        >
          {story.littleThings.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="font-serif font-medium text-3xl sm:text-5xl text-ink"
        >
          {story.littleThings.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="font-body italic text-sm sm:text-base text-ink-soft mt-3 max-w-lg leading-relaxed"
        >
          {story.littleThings.subline}
        </motion.p>

        {/* Quiet open counter + unfold-all helper */}
        <div className="mt-5 flex items-center gap-4 text-xs font-sans text-ink-muted">
          <span className="tabular-nums">
            {openIds.length} of {story.littleThings.notes.length} unfolded
          </span>
          <span aria-hidden="true" className="text-champagne-300">
            ·
          </span>
          <button
            type="button"
            onClick={openAll}
            className="underline underline-offset-4 decoration-champagne-300 hover:text-rose-deep transition-colors"
          >
            {allOpened ? 'Fold all notes' : 'Unfold all'}
          </button>
        </div>

        {/* Five Paper-Fold Notes */}
        <div className="w-full mt-8 space-y-4 perspective-1200 text-left">
          {story.littleThings.notes.map((note, idx) => {
            const isOpen = openIds.includes(note.id);
            const isPlaceholder = note.body.trim().startsWith('[');
            return (
              <motion.article
                key={note.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 + idx * 0.07 }}
                className={`relative rounded-2xl border transition-shadow duration-300 overflow-hidden ${
                  isOpen
                    ? 'letter-paper border-champagne-300/75 shadow-paper-lg'
                    : 'bg-ivory-50/90 border-champagne-200/75 shadow-paper hover:border-rose-dusty/45'
                }`}
              >
                {/* Header Fold Bar */}
                <button
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${note.id}-content`}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 text-left"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-serif italic text-base border transition-colors ${
                        isOpen
                          ? 'bg-rose-deep text-ivory-50 border-rose-deep'
                          : 'bg-blush-100/85 text-rose-deep border-blush-300/70'
                      }`}
                    >
                      {note.roman}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        {note.yearLabel}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug truncate">
                        {note.topic}
                      </h3>
                    </div>
                  </div>
                  <span className="shrink-0 text-rose-dusty flex items-center gap-1.5 text-xs font-sans">
                    <span className="hidden sm:inline">{isOpen ? 'Fold' : 'Open'}</span>
                    {isOpen ? (
                      <MailOpen className="w-4 h-4" />
                    ) : (
                      <Mail className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {/* Animated Paper-Fold Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${note.id}-content`}
                      key="body"
                      initial={{ opacity: 0, height: 0, rotateX: -28 }}
                      animate={{ opacity: 1, height: 'auto', rotateX: 0 }}
                      exit={{ opacity: 0, height: 0, rotateX: -18 }}
                      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'top center' }}
                      className="overflow-hidden border-t border-champagne-200/55"
                    >
                      <div className="px-5 sm:px-7 py-5 sm:py-6">
                        <p
                          className={`font-hand text-[1.32rem] sm:text-[1.48rem] leading-[1.58] ${
                            isPlaceholder ? 'text-ink-soft' : 'text-ink'
                          }`}
                        >
                          {note.body}
                        </p>
                        <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-champagne-200/45">
                          <span className="flex items-center gap-2 font-serif italic text-sm text-rose-deep">
                            <HandDrawnHeart className="w-3.5 h-3.5" stroke="#B87382" />
                            {note.signoff}
                          </span>
                          {isPlaceholder && (
                            <span className="font-sans text-[10px] uppercase tracking-wider text-ink-muted bg-blush-100/80 px-2.5 py-0.5 rounded-full">
                              Editable
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-11"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
          >
            <span>{story.littleThings.continueButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
