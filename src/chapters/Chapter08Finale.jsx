import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Images, Heart, Clock } from 'lucide-react';
import { story } from '../data/story';
import FloatingPetals from '../components/FloatingPetals';
import { DividerSprig } from '../components/BotanicalDecor';

function MidnightFireworks() {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#F0DCE1', '#E5D5B8', '#CFC5DC', '#E5B6C1', '#FAF0DC'];
    const particles = [];

    const spawnBurst = (cx, cy) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 28 + Math.floor(Math.random() * 14);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 0.8 + Math.random() * 1.9;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.9,
          decay: 0.008 + Math.random() * 0.007,
          radius: 1.1 + Math.random() * 1.5,
          color,
        });
      }
    };

    // Gentle initial bursts
    spawnBurst(width * 0.25, height * 0.24);
    spawnBurst(width * 0.76, height * 0.22);

    const interval = setInterval(() => {
      if (particles.length < 180) {
        const x = width * (0.15 + Math.random() * 0.7);
        const y = height * (0.12 + Math.random() * 0.34);
        spawnBurst(x, y);
      }
    }, 2400);

    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.015; // gentle gravity
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}

export default function Chapter08Finale({ onReplay, onGoToGallery }) {
  const [choice, setChoice] = useState(null); // 'ready' | 'needTime' | null

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: (i * 23 + 11) % 98,
        top: (i * 19 + 5) % 88,
        size: 1.5 + (i % 3) * 0.9,
        delay: (i * 0.37) % 4,
      })),
    []
  );

  // Use featured real photographs (falling back cleanly to first 4)
  const featuredPhotos = useMemo(() => {
    const picked = story.memories.photos.filter((p) => p.featured);
    return (picked.length > 0 ? picked : story.memories.photos).slice(0, 4);
  }, []);

  const selectedResponse = choice ? story.finale.choices[choice] : null;

  return (
    <section
      aria-label="Chapter 8: The Finale"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-24 pb-28 text-ivory-50 overflow-hidden"
    >
      {/* Subtle twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-champagne-100 animate-twinkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      <MidnightFireworks />
      <FloatingPetals count={12} tone="dark" active={true} />

      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-[11px] uppercase tracking-[0.28em] text-champagne-200/85 mb-3"
        >
          {story.finale.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08 }}
          className="font-serif font-medium text-4xl sm:text-5xl md:text-6xl leading-[1.1] text-ivory-50"
        >
          {story.finale.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18 }}
          className="font-serif italic text-xl sm:text-2xl text-blush-200 mt-4"
        >
          {story.finale.subtitle}
        </motion.p>

        {/* Keepsake Polaroid Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.3 }}
          className="mt-9 mb-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 w-full max-w-3xl"
        >
          {featuredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
              style={{ rotate: idx % 2 === 0 ? -2.5 : 2.5 }}
              className="bg-ivory-50 p-1.5 sm:p-2 pb-4 sm:pb-5 rounded-[2px] shadow-2xl transition-transform"
            >
              <div className="aspect-[4/5] bg-ivory-200 overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.displayDate || 'Keepsake photograph'}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="font-hand text-sm sm:text-base text-ink mt-1.5 truncate px-1">
                {photo.displayDate}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <DividerSprig tone="dark" className="my-3" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-body text-base sm:text-lg text-ivory-100/90 mt-4 max-w-lg leading-relaxed"
        >
          {story.finale.finalMessage}
        </motion.p>

        {/* Two Equal, Respectful, Local-Only Choices */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5 }}
          className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full max-w-lg"
        >
          <button
            type="button"
            onClick={() => setChoice('ready')}
            aria-pressed={choice === 'ready'}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-serif text-lg transition-all border ${
              choice === 'ready'
                ? 'bg-blush-200 text-midnight-900 border-blush-200 shadow-lg'
                : 'bg-ivory-50/12 text-ivory-50 border-champagne-200/35 hover:bg-ivory-50/22'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>{story.finale.choices.ready.label}</span>
          </button>

          <button
            type="button"
            onClick={() => setChoice('needTime')}
            aria-pressed={choice === 'needTime'}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-serif text-lg transition-all border ${
              choice === 'needTime'
                ? 'bg-lavender-200 text-midnight-900 border-lavender-200 shadow-lg'
                : 'bg-ivory-50/12 text-ivory-50 border-champagne-200/35 hover:bg-ivory-50/22'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{story.finale.choices.needTime.label}</span>
          </button>
        </motion.div>

        {/* Kind Response Card (never transmits anywhere) */}
        <div className="min-h-[112px] w-full max-w-lg mt-5 flex items-start justify-center">
          <AnimatePresence mode="wait">
            {selectedResponse && (
              <motion.div
                key={choice}
                role="status"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="w-full rounded-2xl bg-midnight-700/75 border border-champagne-200/25 backdrop-blur-md p-5 text-center"
              >
                <p className="font-serif italic text-xl text-champagne-100">
                  {selectedResponse.responseTitle}
                </p>
                <p className="font-body text-sm text-ivory-100/80 mt-2 leading-relaxed">
                  {selectedResponse.responseBody}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Replay & Gallery Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-sans uppercase tracking-[0.18em] text-ivory-100/70">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 hover:text-champagne-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{story.finale.replayLabel}</span>
          </button>
          <span aria-hidden="true" className="opacity-30">
            |
          </span>
          <button
            type="button"
            onClick={onGoToGallery}
            className="inline-flex items-center gap-1.5 hover:text-champagne-100 transition-colors"
          >
            <Images className="w-3.5 h-3.5" />
            <span>{story.finale.galleryLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
