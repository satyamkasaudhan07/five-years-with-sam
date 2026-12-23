import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { story } from '../data/story';
import ApologyBear from '../components/ApologyBear';
import { DividerSprig } from '../components/BotanicalDecor';

export default function Chapter02Apology({ onNext }) {
  const isPlaceholder = story.apology.personalNote.trim().startsWith('[');

  return (
    <section
      aria-label="Chapter 2: My Apology"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-24 pb-28"
    >
      <div className="relative z-20 w-full max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-rose-dusty mb-3"
        >
          {story.apology.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-serif font-medium text-3xl sm:text-4xl md:text-[2.8rem] leading-[1.18] text-ink"
        >
          {story.apology.heading}
        </motion.h2>

        <ApologyBear className="my-6 sm:my-7" />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="font-body text-base sm:text-[1.08rem] leading-[1.85] text-ink-soft max-w-xl mx-auto"
        >
          {story.apology.message}
        </motion.p>

        <DividerSprig className="my-8" />

        {/* Honest Personal Reflection Card (Editable via story.js) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="letter-paper rounded-2xl border border-champagne-200/80 shadow-paper p-6 sm:p-8 text-left relative max-w-xl mx-auto"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-rose-deep">
              {story.apology.personalReflectionLabel}
            </span>
            {isPlaceholder && (
              <span className="font-sans text-[10px] uppercase tracking-wider text-ink-muted bg-blush-100/90 border border-blush-300/60 px-2.5 py-0.5 rounded-full">
                Editable in story.js
              </span>
            )}
          </div>

          <p className="font-hand text-xl sm:text-[1.45rem] leading-[1.55] text-ink">
            {story.apology.personalNote}
          </p>

          {story.apology.personalCommitment && (
            <p className="font-body italic text-sm text-ink-soft mt-4 pt-4 border-t border-champagne-200/60 leading-relaxed">
              {story.apology.personalCommitment}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
          >
            <span>{story.apology.buttonLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
