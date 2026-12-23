import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Clock,
  Maximize2,
  Move,
} from 'lucide-react';
import { story } from '../data/story';
import SafeImage from '../components/SafeImage';
import Lightbox from '../components/Lightbox';

function PolaroidCard({ photo, index, onOpen, draggable = false }) {
  const aspectFrameClass =
    photo.aspect === 'landscape'
      ? 'aspect-[4/3]'
      : photo.aspect === 'square'
      ? 'aspect-square'
      : 'aspect-[3/4]';

  return (
    <motion.figure
      initial={{ opacity: 0, y: 20, rotate: photo.rotation }}
      animate={{ opacity: 1, y: 0, rotate: photo.rotation }}
      whileHover={{
        rotate: 0,
        scale: 1.03,
        zIndex: 25,
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
      }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.55) }}
      drag={draggable}
      dragMomentum={false}
      dragElastic={0.18}
      whileDrag={{ scale: 1.05, zIndex: 35, rotate: 0, cursor: 'grabbing' }}
      className={`group relative bg-ivory-50 p-2.5 sm:p-3 pb-5 sm:pb-6 rounded-[2px] shadow-polaroid hover:shadow-polaroid-hover border border-ivory-300/80 transition-shadow ${
        draggable ? 'cursor-grab' : ''
      }`}
    >
      {/* Washi Tape Accent */}
      <div
        aria-hidden="true"
        className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-4 rounded-[1px] z-10 ${
          photo.tape === 'lavender' ? 'washi-tape-lavender rotate-2' : 'washi-tape -rotate-2'
        }`}
      />

      {/* Photo Container — preserves natural aspect ratio without cropping faces */}
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open full-screen photo: ${photo.displayDate || 'Memory'}`}
        className={`block w-full ${aspectFrameClass} bg-ivory-200/70 rounded-[1px] overflow-hidden relative focus-visible:outline-rose-deep`}
      >
        <SafeImage
          src={photo.src}
          alt={photo.caption || photo.displayDate || 'Memory photograph'}
          className="w-full h-full"
          loading={index < 4 ? 'eager' : 'lazy'}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 rounded-full bg-ink/55 text-ivory-50 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Handwritten Caption */}
      <figcaption className="mt-3 text-center px-1">
        <p className="font-hand text-[1.12rem] sm:text-[1.22rem] leading-snug text-ink">
          {photo.caption}
        </p>
        <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-1.5">
          {photo.displayDate}
        </p>
      </figcaption>
    </motion.figure>
  );
}

export default function Chapter04Memories({ onNext }) {
  const photos = story.memories.photos;
  const [viewMode, setViewMode] = useState('scrapbook'); // 'scrapbook' | 'timeline'
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef(null);

  const { datedGroups, undated } = useMemo(() => {
    const dated = [];
    const noDate = [];
    photos.forEach((p, originalIndex) => {
      if (p.date) dated.push({ ...p, originalIndex });
      else noDate.push({ ...p, originalIndex });
    });
    dated.sort((a, b) => a.date.localeCompare(b.date));

    const map = new Map();
    dated.forEach((item) => {
      const year = item.date.slice(0, 4);
      if (!map.has(year)) map.set(year, []);
      map.get(year).push(item);
    });
    return {
      datedGroups: Array.from(map.entries()),
      undated: noDate,
    };
  }, [photos]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) setMobileIndex((i) => Math.min(i + 1, photos.length - 1));
      else setMobileIndex((i) => Math.max(i - 1, 0));
    }
    touchStartX.current = null;
  };

  const currentMobilePhoto = photos[mobileIndex];

  return (
    <section
      aria-label="Chapter 4: Our Memories"
      className="relative min-h-[100svh] flex flex-col items-center px-4 sm:px-6 pt-24 pb-28"
    >
      <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-[11px] uppercase tracking-[0.26em] text-rose-dusty mb-2 text-center"
        >
          {story.memories.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="font-serif font-medium text-4xl sm:text-5xl text-ink text-center"
        >
          {story.memories.heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="font-body italic text-sm sm:text-base text-ink-soft mt-3 max-w-xl text-center leading-relaxed"
        >
          {story.memories.subline}
        </motion.p>

        {/* View Toggle */}
        <div className="mt-6 flex items-center gap-2 rounded-full p-1 bg-ivory-50/90 border border-champagne-200/80 shadow-sm">
          <button
            type="button"
            onClick={() => setViewMode('scrapbook')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-sans tracking-wide transition-colors ${
              viewMode === 'scrapbook'
                ? 'bg-rose-deep text-ivory-50'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Scrapbook</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('timeline')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-sans tracking-wide transition-colors ${
              viewMode === 'timeline'
                ? 'bg-rose-deep text-ivory-50'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Timeline</span>
          </button>
        </div>

        {/* Hint on desktop for draggable polaroids */}
        {viewMode === 'scrapbook' && (
          <p className="hidden md:flex items-center gap-1.5 font-sans text-[11px] text-ink-muted/80 mt-3">
            <Move className="w-3 h-3" /> Drag polaroids gently to rearrange them, or click to zoom
          </p>
        )}

        {/* SCRAPBOOK VIEW */}
        {viewMode === 'scrapbook' && (
          <>
            {/* Mobile Swipe Carousel */}
            <div className="md:hidden w-full max-w-sm mt-7">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative"
              >
                <PolaroidCard
                  key={currentMobilePhoto.id}
                  photo={currentMobilePhoto}
                  index={mobileIndex}
                  onOpen={setLightboxIndex}
                  draggable={false}
                />
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-between mt-5 px-2">
                <button
                  type="button"
                  onClick={() => setMobileIndex((i) => Math.max(i - 1, 0))}
                  disabled={mobileIndex === 0}
                  aria-label="Previous memory"
                  className="rounded-full p-2 bg-ivory-50 border border-champagne-200/80 text-ink disabled:opacity-30 shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-sans text-xs tracking-widest uppercase text-ink-muted tabular-nums">
                  {mobileIndex + 1} / {photos.length} · Swipe
                </span>
                <button
                  type="button"
                  onClick={() => setMobileIndex((i) => Math.min(i + 1, photos.length - 1))}
                  disabled={mobileIndex === photos.length - 1}
                  aria-label="Next memory"
                  className="rounded-full p-2 bg-ivory-50 border border-champagne-200/80 text-ink disabled:opacity-30 shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Compact Thumbnail Strip */}
              <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-2 px-1">
                {photos.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setMobileIndex(idx)}
                    aria-label={`Select photo ${idx + 1}`}
                    className={`shrink-0 w-12 h-14 rounded-sm overflow-hidden border-2 transition-all bg-ivory-200 ${
                      idx === mobileIndex
                        ? 'border-rose-deep scale-105 shadow-sm'
                        : 'border-transparent opacity-60'
                    }`}
                  >
                    <img
                      src={p.src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop & Tablet Staggered Polaroid Scrapbook */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-10 w-full items-start">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className={idx % 3 === 1 ? 'lg:mt-10' : idx % 3 === 2 ? 'lg:mt-4' : ''}
                >
                  <PolaroidCard
                    photo={photo}
                    index={idx}
                    onOpen={setLightboxIndex}
                    draggable={true}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* TIMELINE VIEW (available on both mobile & desktop) */}
        {viewMode === 'timeline' && (
          <div className="w-full max-w-4xl mt-10 space-y-12">
            {datedGroups.map(([year, items]) => (
              <div key={year} className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-serif text-3xl text-rose-deep font-medium">
                    {year}
                  </span>
                  <span className="h-px flex-1 bg-champagne-300/45" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                  {items.map((item) => (
                    <PolaroidCard
                      key={item.id}
                      photo={item}
                      index={item.originalIndex}
                      onOpen={setLightboxIndex}
                      draggable={false}
                    />
                  ))}
                </div>
              </div>
            ))}

            {undated.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-serif italic text-2xl text-lavender-muted">
                    Saved keepsakes
                  </span>
                  <span className="h-px flex-1 bg-champagne-300/45" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                  {undated.map((item) => (
                    <PolaroidCard
                      key={item.id}
                      photo={item}
                      index={item.originalIndex}
                      onOpen={setLightboxIndex}
                      draggable={false}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Continue CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-14"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-rose-deep text-ivory-50 font-serif text-lg tracking-wide shadow-paper hover:bg-rose-ink transition-colors"
          >
            <span>{story.memories.continueButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox */}
      <Lightbox
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
