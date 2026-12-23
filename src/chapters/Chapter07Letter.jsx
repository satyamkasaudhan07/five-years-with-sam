import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Feather, Eye } from 'lucide-react';
import { story } from '../data/story';
import WaxSeal from '../components/WaxSeal';
import { DividerSprig } from '../components/BotanicalDecor';

export default function Chapter07Letter({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [typewriterActive, setTypewriterActive] = useState(false);
  const [revealedChars, setRevealedChars] = useState(0);

  const fullText = useMemo(() => {
    const blocks = [
      story.letter.salutation,
      ...story.letter.paragraphs,
      `${story.letter.closingLine}\n${story.letter.signature}`,
    ];
    return blocks.join('\n\n');
  }, []);

  useEffect(() => {
    if (!opened || !typewriterActive) return;
    if (revealedChars >= fullText.length) {
      setTypewriterActive(false);
      return;
    }
    const timer = setTimeout(() => {
      setRevealedChars((c) => Math.min(c + 3, fullText.length));
    }, 28);
    return () => clearTimeout(timer);
  }, [opened, typewriterActive, revealedChars, fullText.length]);

  const handleOpenEnvelope = () => {
    setOpened(true);
    setTypewriterActive(false);
    setRevealedChars(fullText.length);
  };

  const handleStartTypewriter = () => {
    setRevealedChars(0);
    setTypewriterActive(true);
  };

  const handleShowInstant = () => {
    setTypewriterActive(false);
    setRevealedChars(fullText.length);
  };

  const isTyping = typewriterActive && revealedChars < fullText.length;

  return (
    <section
      aria-label="Chapter 7: My Letter to You"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-24 pb-28"
    >
      <div className="relative z-20 w-full max-w-2xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-rose-dusty mb-2 text-center"
        >
          {story.letter.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="font-serif font-medium text-3xl sm:text-5xl text-ink text-center mb-8"
        >
          {story.letter.heading}
        </motion.h2>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed-letter"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[360px] flex flex-col items-center"
            >
              <div
                onClick={handleOpenEnvelope}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenEnvelope();
                  }
                }}
                aria-label="Break seal and open letter"
                className="relative w-full aspect-[1.48/1] rounded-md shadow-paper-lg bg-gradient-to-br from-[#FAF3EA] to-[#EDE0D3] border border-champagne-200/80 cursor-pointer group overflow-hidden"
              >
                <svg
                  viewBox="0 0 360 245"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <polygon points="0,0 185,126 0,245" fill="#F2E7DA" />
                  <polygon points="360,0 175,126 360,245" fill="#ECE0D2" />
                  <polygon points="0,245 180,118 360,245" fill="#F7EEE3" />
                  <polygon points="0,0 360,0 180,132" fill="#FBF5EE" />
                  <path
                    d="M 0 0 L 180 132 L 360 0"
                    fill="none"
                    stroke="rgba(200,168,120,0.45)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 0 245 L 180 118 L 360 245"
                    fill="none"
                    stroke="rgba(200,168,120,0.35)"
                    strokeWidth="1.1"
                  />
                </svg>

                <span className="absolute bottom-4 inset-x-0 text-center font-hand text-lg text-ink-soft">
                  For {story.recipientName}
                </span>

                <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
                  <WaxSeal
                    label={story.senderName.slice(0, 1)}
                    size={62}
                    ariaLabel="Wax seal"
                  />
                </div>
              </div>

              <p className="font-body italic text-xs text-ink-muted mt-5">
                {story.letter.sealHint}
              </p>
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="mt-4 inline-flex items-center gap-2 rounded-full px-7 py-3 bg-rose-deep text-ivory-50 font-serif text-lg shadow-paper hover:bg-rose-ink transition-colors"
              >
                <Feather className="w-4 h-4 opacity-85" />
                <span>{story.letter.openButton}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="unfolded-letter"
              initial={{ opacity: 0, y: 26, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {/* Controls bar above letter */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
                <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                  {story.dates.fifthYearReadable}
                </span>
                <div className="flex items-center gap-2">
                  {isTyping ? (
                    <button
                      type="button"
                      onClick={handleShowInstant}
                      className="inline-flex items-center gap-1.5 text-xs font-sans text-rose-deep hover:text-rose-ink underline underline-offset-4 decoration-rose-dusty/50"
                    >
                      <Eye className="w-3.5 h-3.5" /> Show full letter
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStartTypewriter}
                      className="inline-flex items-center gap-1.5 text-xs font-sans text-ink-muted hover:text-rose-deep underline underline-offset-4 decoration-champagne-300/70"
                    >
                      <Feather className="w-3.5 h-3.5" /> Replay slowly
                    </button>
                  )}
                </div>
              </div>

              {/* Textured Ivory Letter Sheet */}
              <article className="letter-paper rounded-xl border border-champagne-200/85 shadow-paper-lg px-6 sm:px-10 md:px-12 py-9 sm:py-12 relative">
                {isTyping ? (
                  <p className="font-hand text-[1.4rem] sm:text-[1.6rem] leading-[1.65] text-ink whitespace-pre-wrap">
                    {fullText.slice(0, revealedChars)}
                    <span className="inline-block w-0.5 h-5 bg-rose-dusty align-middle ml-0.5 animate-pulse" />
                  </p>
                ) : (
                  <div className="space-y-5 font-hand text-[1.42rem] sm:text-[1.62rem] leading-[1.6] text-ink">
                    <p className="text-rose-ink text-[1.65rem] sm:text-[1.85rem]">
                      {story.letter.salutation}
                    </p>
                    {story.letter.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                    <div className="pt-4">
                      <p>{story.letter.closingLine}</p>
                      <p className="text-[1.85rem] sm:text-[2.1rem] text-rose-ink mt-1">
                        {story.letter.signature}
                      </p>
                    </div>
                  </div>
                )}

                <DividerSprig className="mt-8" />
              </article>

              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
                >
                  <span>{story.letter.continueButton}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
