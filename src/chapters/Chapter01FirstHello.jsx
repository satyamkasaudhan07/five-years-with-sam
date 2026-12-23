import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { story } from '../data/story';
import { getCountdown, pad2 } from '../utils/timeUtils';
import WaxSeal from '../components/WaxSeal';
import FloatingPetals from '../components/FloatingPetals';
import { DividerSprig } from '../components/BotanicalDecor';

export default function Chapter01FirstHello({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    getCountdown(story.dates.anniversaryMidnightISO)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(story.dates.anniversaryMidnightISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpen = () => {
    setOpened(true);
  };

  return (
    <section
      aria-label="Chapter 1: The First Hello"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-20 pb-24"
    >
      {/* Delicate floating petals gently intensify when opened */}
      <FloatingPetals count={opened ? 20 : 8} active={true} />

      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* Eyebrow & Date Range */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-ink-muted mb-3"
        >
          {story.firstHello.eyebrow}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="font-serif italic text-lg sm:text-xl text-rose-deep tracking-[0.12em] mb-4"
        >
          {story.dates.spanLabel}
        </motion.p>

        {/* Main Editorial Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16 }}
          className="font-serif font-medium text-4xl sm:text-5xl md:text-[3.4rem] leading-[1.12] text-ink tracking-tight"
        >
          {story.firstHello.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24 }}
          className="font-body italic text-sm sm:text-base text-ink-soft mt-4 max-w-md leading-relaxed"
        >
          {story.firstHello.subline}
        </motion.p>

        {/* Sealed Interactive Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 sm:mt-12 w-full max-w-[340px] sm:max-w-[390px] perspective-1200"
        >
          {/* Soft ambient halo behind envelope */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full blur-2xl opacity-55 -z-10"
            style={{
              background:
                'radial-gradient(circle, rgba(240,220,225,0.85) 0%, rgba(230,224,238,0.45) 55%, transparent 75%)',
            }}
          />

          <div
            onClick={!opened ? handleOpen : undefined}
            role={!opened ? 'button' : undefined}
            tabIndex={!opened ? 0 : undefined}
            onKeyDown={(e) => {
              if (!opened && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                handleOpen();
              }
            }}
            aria-label={!opened ? 'Open the sealed envelope' : undefined}
            className={`relative w-full aspect-[1.52/1] rounded-md shadow-paper-lg select-none ${
              !opened ? 'cursor-pointer group' : ''
            }`}
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-[#F7EFE6] via-[#F3E9DE] to-[#ECE0D3] border border-champagne-200/70" />

            {/* Inner Letter Card sliding upward when opened */}
            <motion.div
              initial={false}
              animate={
                opened
                  ? { y: '-42%', opacity: 1, rotate: -0.6 }
                  : { y: '6%', opacity: 0.92, rotate: 0 }
              }
              transition={{ duration: 0.95, delay: opened ? 0.28 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 sm:inset-x-5 top-3 bottom-3 rounded-sm bg-ivory-50 border border-champagne-200/60 shadow-paper flex flex-col items-center justify-center px-5 py-4 z-10"
            >
              <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-rose-dusty/80 mb-1.5">
                For {story.recipientName}
              </span>
              <p className="font-hand text-xl sm:text-2xl text-ink leading-snug">
                {opened ? story.firstHello.afterOpenNote : 'A note for December 24'}
              </p>
              <span className="mt-2 font-serif italic text-xs text-ink-muted">
                — {story.senderName}
              </span>
            </motion.div>

            {/* Envelope Front Side & Bottom Flaps */}
            <svg
              viewBox="0 0 380 250"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-md overflow-hidden"
            >
              {/* Left flap */}
              <polygon points="0,0 198,132 0,250" fill="#F1E5D8" />
              <line x1="0" y1="0" x2="198" y2="132" stroke="rgba(200,168,120,0.28)" strokeWidth="1" />
              {/* Right flap */}
              <polygon points="380,0 182,132 380,250" fill="#EDE0D1" />
              <line x1="380" y1="0" x2="182" y2="132" stroke="rgba(200,168,120,0.28)" strokeWidth="1" />
              {/* Bottom flap */}
              <polygon points="0,250 190,118 380,250" fill="#F6ECE1" />
              <path
                d="M 0 250 L 190 118 L 380 250"
                fill="none"
                stroke="rgba(200,168,120,0.4)"
                strokeWidth="1.2"
              />
            </svg>

            {/* Animated Top Flap */}
            <motion.div
              initial={false}
              animate={{ rotateX: opened ? 175 : 0 }}
              transition={{ duration: 0.72, ease: [0.32, 0.72, 0, 1] }}
              style={{
                transformOrigin: 'top center',
                zIndex: opened ? 5 : 30,
              }}
              className="absolute top-0 inset-x-0 h-[57%] preserve-3d pointer-events-none"
            >
              <svg
                viewBox="0 0 380 142"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-sm"
              >
                <defs>
                  <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F9F2EA" />
                    <stop offset="100%" stopColor="#EFE1D4" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 380,0 190,138" fill="url(#flapGrad)" />
                <path
                  d="M 0 0 L 190 138 L 380 0"
                  fill="none"
                  stroke="rgba(200,168,120,0.45)"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Wax Seal Centered on Flap Tip */}
            <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-40">
              <WaxSeal
                label="24·12"
                size={60}
                broken={opened}
                onClick={!opened ? handleOpen : undefined}
                ariaLabel="Break wax seal and open surprise"
              />
            </div>
          </div>
        </motion.div>

        {/* Action Button */}
        <div className="mt-9 min-h-[56px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.button
                key="open-btn"
                type="button"
                onClick={handleOpen}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
              >
                <span>{story.firstHello.openButton}</span>
                <Sparkles className="w-4 h-4 opacity-80" />
              </motion.button>
            ) : (
              <motion.button
                key="next-btn"
                type="button"
                onClick={onNext}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-ink text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
              >
                <span>{story.firstHello.continueButton}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Live IST Midnight Countdown or Celebration Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-8 w-full max-w-md"
        >
          <DividerSprig className="mb-4" />
          {countdown.isPast ? (
            <p className="font-hand text-xl text-rose-deep">
              {story.firstHello.celebrationMessage}
            </p>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                {story.firstHello.countdownLabel}
              </p>
              <div className="flex items-center gap-3 sm:gap-5 font-serif text-ink tabular-nums">
                {[
                  { label: 'days', value: pad2(countdown.days) },
                  { label: 'hrs', value: pad2(countdown.hours) },
                  { label: 'min', value: pad2(countdown.minutes) },
                  { label: 'sec', value: pad2(countdown.seconds) },
                ].map((unit, idx) => (
                  <React.Fragment key={unit.label}>
                    <div className="flex flex-col items-center min-w-[42px]">
                      <span className="text-2xl sm:text-3xl leading-none font-medium text-rose-deep">
                        {unit.value}
                      </span>
                      <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-1">
                        {unit.label}
                      </span>
                    </div>
                    {idx < 3 && (
                      <span className="text-champagne-300 text-lg -mt-4">:</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <p className="font-body italic text-[11px] text-ink-muted/85 mt-1">
                No need to wait — you can read every page right now.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
