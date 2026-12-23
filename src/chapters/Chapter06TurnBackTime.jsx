import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { story } from '../data/story';
import { DividerSprig } from '../components/BotanicalDecor';

function ReversingClock() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center my-6 sm:my-8">
      {/* Soft lavender-champagne ambient aura */}
      <div
        aria-hidden="true"
        className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full blur-3xl opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(230,224,238,0.9) 0%, rgba(240,220,225,0.55) 55%, transparent 78%)',
        }}
      />

      <svg
        viewBox="0 0 220 220"
        className="relative w-44 h-44 sm:w-52 sm:h-52 drop-shadow-sm"
        role="img"
        aria-label="An antique clock whose hands gently turn backward"
      >
        {/* Outer soft reverse-motion ring */}
        <motion.circle
          cx="110"
          cy="110"
          r="99"
          fill="none"
          stroke="rgba(184, 115, 130, 0.25)"
          strokeWidth="1"
          strokeDasharray="4 7"
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '110px', originY: '110px' }}
        />

        {/* Brass/champagne rim */}
        <circle
          cx="110"
          cy="110"
          r="88"
          fill="#FDFBF7"
          stroke="#C8A878"
          strokeWidth="2.5"
        />
        <circle
          cx="110"
          cy="110"
          r="81"
          fill="none"
          stroke="rgba(200, 168, 120, 0.35)"
          strokeWidth="0.9"
        />

        {/* 12 Hour ticks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const isQuarter = i % 3 === 0;
          const r1 = isQuarter ? 66 : 71;
          const r2 = 77;
          const x1 = 110 + r1 * Math.sin(angle);
          const y1 = 110 - r1 * Math.cos(angle);
          const x2 = 110 + r2 * Math.sin(angle);
          const y2 = 110 - r2 * Math.cos(angle);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isQuarter ? '#8F4E5D' : '#B59B78'}
              strokeWidth={isQuarter ? '2' : '1.2'}
              strokeLinecap="round"
            />
          );
        })}

        {/* Quiet Roman numerals at 12, 3, 6, 9 */}
        <text x="110" y="54" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="14" fill="#6B5559">
          XII
        </text>
        <text x="166" y="115" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="14" fill="#6B5559">
          III
        </text>
        <text x="110" y="175" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="14" fill="#6B5559">
          VI
        </text>
        <text x="54" y="115" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="14" fill="#6B5559">
          IX
        </text>

        {/* Hour hand slowly turning backward */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [45, -315] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '110px', originY: '110px' }}
        >
          <line
            x1="110"
            y1="110"
            x2="110"
            y2="68"
            stroke="#3A2B2E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Minute hand turning backward slightly faster */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [180, -180] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '110px', originY: '110px' }}
        >
          <line
            x1="110"
            y1="114"
            x2="110"
            y2="46"
            stroke="#8F4E5D"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Delicate second sweep reversing smoothly */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [0, -360] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '110px', originY: '110px' }}
        >
          <line
            x1="110"
            y1="122"
            x2="110"
            y2="38"
            stroke="#C8A878"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Center pin */}
        <circle cx="110" cy="110" r="5" fill="#8F4E5D" />
        <circle cx="110" cy="110" r="2.2" fill="#FDFBF7" />
      </svg>
    </div>
  );
}

export default function Chapter06TurnBackTime({ onNext }) {
  const totalLines = story.turnBackTime.lines.length;
  const [revealedCount, setRevealedCount] = useState(1);

  const allRevealed = revealedCount >= totalLines;

  return (
    <section
      aria-label="Chapter 6: If I Could Turn Back Time"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-24 pb-28"
    >
      {/* Subtle dusk lavender tint for this chapter */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(230,224,238,0.55) 0%, rgba(248,238,240,0.35) 55%, rgba(250,246,241,0) 100%)',
        }}
      />

      <div className="relative z-20 w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-lavender-muted mb-2"
        >
          {story.turnBackTime.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="font-serif font-medium text-3xl sm:text-5xl text-ink leading-tight"
        >
          {story.turnBackTime.heading}
        </motion.h2>

        <ReversingClock />

        {/* Revealed Reflections One by One */}
        <div className="w-full max-w-lg space-y-4 min-h-[210px] flex flex-col items-center justify-start">
          <AnimatePresence>
            {story.turnBackTime.lines.slice(0, revealedCount).map((line, idx) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic text-xl sm:text-2xl text-ink-soft leading-relaxed"
              >
                <span className="font-sans not-italic text-[10px] text-rose-dusty mr-2.5 tracking-widest align-middle">
                  0{idx + 1}
                </span>
                {line}
              </motion.p>
            ))}
          </AnimatePresence>

          {allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3 }}
              className="w-full pt-4"
            >
              <DividerSprig className="mb-5" />
              <p className="font-serif font-medium text-2xl sm:text-[1.75rem] text-rose-ink leading-snug">
                {story.turnBackTime.closing}
              </p>
            </motion.div>
          )}
        </div>

        {/* Interactive Reveal / Continue Controls */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {!allRevealed ? (
            <>
              <button
                type="button"
                onClick={() => setRevealedCount((c) => Math.min(c + 1, totalLines))}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
              >
                <RotateCcw className="w-4 h-4 opacity-85" />
                <span>{story.turnBackTime.revealNextLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setRevealedCount(totalLines)}
                className="rounded-full px-5 py-3 text-xs font-sans uppercase tracking-[0.16em] text-ink-muted hover:text-ink border border-champagne-200/80 bg-ivory-50/80 transition-colors"
              >
                {story.turnBackTime.revealAllLabel}
              </button>
            </>
          ) : (
            <motion.button
              type="button"
              onClick={onNext}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
            >
              <span>{story.turnBackTime.continueButton}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
