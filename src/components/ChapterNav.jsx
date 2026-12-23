import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { story } from '../data/story';
import MusicToggle from './MusicToggle';

export default function ChapterNav({ currentIndex, onSelect, onPrev, onNext, dark = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const total = story.chapters.length;
  const current = story.chapters[currentIndex];
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < total - 1;

  return (
    <>
      {/* Subtle Top Header */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 pointer-events-auto">
          {/* Chapter Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open chapter index"
            aria-expanded={menuOpen}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-sans tracking-wider uppercase transition-all duration-300 ${
              dark
                ? 'glass-nav-dark text-ivory-100 hover:bg-midnight-600/80'
                : 'glass-nav text-ink hover:bg-blush-100/80'
            }`}
          >
            {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            <span className="tabular-nums">
              {current.number} / 0{total}
            </span>
            <span className="hidden md:inline opacity-70">· {current.title}</span>
          </button>

          {/* Center Minimal Progress Dots (Desktop/Tablet) */}
          <nav
            aria-label="Chapter progress"
            className="hidden sm:flex items-center gap-2 rounded-full px-3.5 py-2 transition-all duration-300"
            style={{
              background: dark ? 'rgba(30,23,38,0.52)' : 'rgba(250,246,241,0.68)',
              backdropFilter: 'blur(10px)',
              border: dark ? '1px solid rgba(229,213,184,0.14)' : '1px solid rgba(200,168,120,0.2)',
            }}
          >
            {story.chapters.map((ch, idx) => {
              const isActive = idx === currentIndex;
              const isVisited = idx < currentIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelect(idx)}
                  aria-label={`Go to chapter ${ch.number}: ${ch.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${ch.number}. ${ch.title}`}
                  className="group p-1 flex items-center justify-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? dark
                          ? 'w-5 h-1.5 bg-champagne-200'
                          : 'w-5 h-1.5 bg-rose-deep'
                        : isVisited
                        ? dark
                          ? 'w-1.5 h-1.5 bg-blush-300/70'
                          : 'w-1.5 h-1.5 bg-rose-dusty/60'
                        : dark
                        ? 'w-1.5 h-1.5 bg-ivory-100/25 group-hover:bg-ivory-100/60'
                        : 'w-1.5 h-1.5 bg-ink/20 group-hover:bg-rose-dusty/60'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Music Toggle */}
          <MusicToggle dark={dark} />
        </div>
      </header>

      {/* Expandable Chapter Index Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Chapters"
              className={`fixed top-14 left-3 sm:left-6 z-50 w-[calc(100vw-1.5rem)] max-w-xs rounded-3xl p-4 shadow-paper-lg ${
                dark
                  ? 'bg-midnight-800/95 text-ivory-100 border border-champagne-300/20'
                  : 'bg-ivory-50/95 text-ink border border-champagne-200/70'
              }`}
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] opacity-60 px-2 pb-2 mb-1 border-b border-champagne-300/25">
                Chapters · Read at your pace
              </p>
              <ul className="space-y-1">
                {story.chapters.map((ch, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(idx);
                          setMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          active
                            ? dark
                              ? 'bg-midnight-600/90 text-champagne-100'
                              : 'bg-blush-100 text-rose-ink'
                            : dark
                            ? 'hover:bg-midnight-700/70 text-ivory-100/85'
                            : 'hover:bg-ivory-200/80 text-ink'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="font-sans text-[11px] tabular-nums opacity-60">
                            {ch.number}
                          </span>
                          <span className="font-serif text-base leading-tight truncate">
                            {ch.title}
                          </span>
                        </span>
                        {active && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              dark ? 'bg-champagne-200' : 'bg-rose-deep'
                            }`}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Navigation Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 px-3 sm:px-6 pb-3 sm:pb-4 pointer-events-none">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3 pointer-events-auto">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            aria-label="Previous chapter"
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-sans tracking-wide transition-all duration-300 ${
              dark
                ? 'glass-nav-dark text-ivory-100 hover:bg-midnight-600/80 disabled:opacity-25 disabled:pointer-events-none'
                : 'glass-nav text-ink hover:bg-blush-100/85 disabled:opacity-25 disabled:pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          {/* Mobile mini progress bar */}
          <div className="sm:hidden flex items-center gap-1.5 px-2">
            {story.chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={`Chapter ${ch.number}`}
                className="py-2 px-0.5"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? dark
                        ? 'w-4 h-1 bg-champagne-200'
                        : 'w-4 h-1 bg-rose-deep'
                      : idx < currentIndex
                      ? dark
                        ? 'w-1.5 h-1 bg-blush-300/65'
                        : 'w-1.5 h-1 bg-rose-dusty/55'
                      : dark
                      ? 'w-1 h-1 bg-ivory-100/25'
                      : 'w-1 h-1 bg-ink/20'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            aria-label="Next chapter"
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-sans tracking-wide transition-all duration-300 ${
              dark
                ? 'glass-nav-dark text-ivory-100 hover:bg-midnight-600/80 disabled:opacity-25 disabled:pointer-events-none'
                : 'glass-nav text-ink hover:bg-blush-100/85 disabled:opacity-25 disabled:pointer-events-none'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </>
  );
}
