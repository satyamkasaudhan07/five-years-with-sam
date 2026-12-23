import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { story } from '../data/story';
import { getElapsedCalendarTime, pad2 } from '../utils/timeUtils';
import SafeImage from '../components/SafeImage';
import { DividerSprig } from '../components/BotanicalDecor';

// December 2021 started on a Wednesday (index 3 if Sun=0).
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DEC_2021_START_OFFSET = 3; // Wed Dec 1, 2021
const DEC_2021_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function Chapter03Origin({ onNext }) {
  const [elapsed, setElapsed] = useState(() =>
    getElapsedCalendarTime(story.dates.firstConversationISO)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(getElapsedCalendarTime(story.dates.firstConversationISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hasChatScreenshot = Boolean(story.origin.firstChatScreenshot?.src);

  return (
    <section
      aria-label="Chapter 3: Where It All Began"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-24 pb-28"
    >
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-lavender-muted mb-3"
        >
          {story.origin.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="font-serif font-medium text-3xl sm:text-4xl md:text-[2.9rem] leading-[1.16] text-ink max-w-2xl"
        >
          {story.origin.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="font-body italic text-sm sm:text-base text-ink-soft mt-3 max-w-xl leading-relaxed"
        >
          {story.origin.subline}
        </motion.p>

        {/* Calendar Card + Live Elapsed Counter */}
        <div className="mt-10 w-full grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Vintage December 2021 Calendar Page */}
          <motion.div
            initial={{ opacity: 0, y: 18, rotate: -2.2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.4 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 mx-auto w-full max-w-[300px] bg-ivory-50 rounded-md border border-champagne-200/80 shadow-paper-lg p-5 relative"
          >
            {/* Tiny washi tape at top */}
            <div
              aria-hidden="true"
              className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 -rotate-1 rounded-[1px]"
            />
            <div className="flex items-baseline justify-between border-b border-champagne-200/70 pb-2.5 mb-3">
              <span className="font-serif text-2xl font-medium text-ink">
                {story.origin.calendarMonth}
              </span>
              <span className="font-serif italic text-lg text-rose-deep">
                {story.origin.calendarYear}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-y-2 text-center mb-1.5">
              {WEEKDAYS.map((d, i) => (
                <span
                  key={i}
                  className="font-sans text-[10px] tracking-widest text-ink-muted/75"
                >
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-1.5 text-center font-serif text-sm text-ink-soft">
              {Array.from({ length: DEC_2021_START_OFFSET }).map((_, i) => (
                <span key={`empty-${i}`} />
              ))}
              {DEC_2021_DAYS.map((day) => {
                const isSpecial = day === story.origin.highlightDay;
                return (
                  <div
                    key={day}
                    className="relative flex items-center justify-center h-8"
                  >
                    <span
                      className={
                        isSpecial
                          ? 'relative z-10 font-semibold text-rose-ink'
                          : 'opacity-75'
                      }
                    >
                      {day}
                    </span>
                    {isSpecial && (
                      <svg
                        viewBox="0 0 42 42"
                        className="absolute inset-0 w-9 h-9 -top-0.5 left-1/2 -translate-x-1/2 pointer-events-none"
                        aria-hidden="true"
                      >
                        <motion.circle
                          cx="21"
                          cy="21"
                          r="16.5"
                          fill="rgba(240, 220, 225, 0.55)"
                          stroke="#B87382"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 1.25, delay: 0.65, ease: 'easeInOut' }}
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="font-hand text-lg text-rose-deep mt-3 pt-2 border-t border-champagne-200/50">
              the day we first spoke
            </p>
          </motion.div>

          {/* Live Elapsed Counter */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32 }}
            className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-ink-muted mb-4">
              {story.origin.counterHeading}
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 w-full">
              {[
                { label: 'Years', value: elapsed.years },
                { label: 'Months', value: elapsed.months },
                { label: 'Days', value: elapsed.days },
                { label: 'Hours', value: pad2(elapsed.hours) },
                { label: 'Minutes', value: pad2(elapsed.minutes) },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-ivory-50/90 border border-champagne-200/75 rounded-2xl px-3 py-4 shadow-paper flex flex-col items-center justify-center"
                >
                  <span className="font-serif text-3xl sm:text-[2.1rem] leading-none font-medium text-rose-deep tabular-nums">
                    {item.value}
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-1.5">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-body italic text-xs text-ink-muted mt-3.5 leading-relaxed">
              …and {pad2(elapsed.seconds)} seconds, counting softly since{' '}
              {story.dates.firstDayReadable}.
            </p>

            {/* Optional First Conversation Screenshot — rendered ONLY if provided */}
            {hasChatScreenshot && (
              <div className="mt-6 w-full max-w-sm bg-ivory-50 p-3 rounded-sm shadow-paper border border-champagne-200/70">
                <SafeImage
                  src={story.origin.firstChatScreenshot.src}
                  alt={story.origin.firstChatScreenshot.alt || 'Our first conversation'}
                  className="w-full max-h-64 rounded-sm"
                />
                {story.origin.firstChatScreenshot.caption && (
                  <p className="font-hand text-lg text-ink mt-2 text-center">
                    {story.origin.firstChatScreenshot.caption}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </div>

        <DividerSprig className="my-10" />

        {/* Quiet 2021 — 2026 Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.42 }}
          className="w-full"
        >
          <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-ink-muted mb-6">
            Five chapters of time · 2021 — 2026
          </p>

          {/* Desktop horizontal timeline / Mobile vertical timeline */}
          <div className="relative">
            {/* Connector line (desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-4 left-6 right-6 h-px bg-champagne-300/60"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-3">
              {story.origin.timeline.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.5 + idx * 0.08 }}
                  className="relative flex flex-col items-center text-center px-1"
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-serif text-xs border mb-2.5 relative z-10 ${
                      idx === 0 || idx === story.origin.timeline.length - 1
                        ? 'bg-rose-deep text-ivory-50 border-rose-deep shadow-sm'
                        : 'bg-ivory-50 text-rose-deep border-champagne-300'
                    }`}
                  >
                    {item.year.slice(2)}
                  </span>
                  <span className="font-serif text-base font-medium text-ink leading-none">
                    {item.year}
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-wider text-rose-dusty mt-1">
                    {item.date}
                  </span>
                  <span
                    className={`font-hand text-base leading-snug mt-1 ${
                      item.label.startsWith('[') ? 'text-ink-muted/75' : 'text-ink-soft'
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
          >
            <span>{story.origin.continueButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
