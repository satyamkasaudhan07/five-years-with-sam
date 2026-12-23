import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { story } from '../data/story';

export default function MusicToggle({ dark = false }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [missingNotice, setMissingNotice] = useState(false);
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  if (!story.music?.enabled) return null;

  const showNotice = () => {
    setMissingNotice(true);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setMissingNotice(false), 4500);
  };

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = story.music.volume ?? 0.36;
      await audio.play();
      setIsPlaying(true);
      setMissingNotice(false);
    } catch {
      setIsPlaying(false);
      showNotice();
    }
  };

  return (
    <div className="relative">
      <audio
        ref={audioRef}
        src={story.music.src}
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
        }}
      />
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-sans tracking-wide transition-all duration-300 ${
          dark
            ? 'glass-nav-dark text-ivory-100 hover:bg-midnight-600/80'
            : 'glass-nav text-ink hover:bg-blush-100/80'
        }`}
      >
        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-rose-dusty" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 opacity-70" />
        )}
        <span className="hidden sm:inline">
          {isPlaying ? story.music.title : 'Music'}
        </span>
      </button>

      <AnimatePresence>
        {missingNotice && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="status"
            className={`absolute right-0 top-10 w-64 rounded-2xl p-3 shadow-paper text-xs leading-relaxed z-50 ${
              dark
                ? 'bg-midnight-700/95 text-ivory-100 border border-champagne-300/20'
                : 'bg-ivory-50/95 text-ink border border-champagne-200/70'
            }`}
          >
            <div className="flex items-start gap-2">
              <Music2 className="w-4 h-4 shrink-0 mt-0.5 text-rose-dusty" />
              <p>
                No audio file found yet. Place your song at{' '}
                <code className="text-[11px] font-mono opacity-90">
                  public{story.music.src}
                </code>{' '}
                to enable optional music.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
