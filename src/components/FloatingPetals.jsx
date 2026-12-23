import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FloatingPetals({ count = 16, tone = 'light', active = true }) {
  const prefersReduced = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => {
        const left = (idx * 17 + 7) % 96;
        const size = 10 + ((idx * 5) % 10);
        const delay = (idx * 0.45) % 6;
        const duration = 9 + ((idx * 2.1) % 7);
        const drift = (idx % 2 === 0 ? 1 : -1) * (18 + ((idx * 7) % 28));
        const rotate = (idx * 47) % 360;
        const palettes =
          tone === 'dark'
            ? ['rgba(240, 220, 225, 0.42)', 'rgba(229, 197, 205, 0.34)', 'rgba(230, 224, 238, 0.32)', 'rgba(229, 213, 184, 0.28)']
            : ['rgba(229, 197, 205, 0.65)', 'rgba(240, 220, 225, 0.72)', 'rgba(230, 224, 238, 0.6)', 'rgba(212, 165, 176, 0.45)'];
        return {
          id: idx,
          left,
          size,
          delay,
          duration,
          drift,
          rotate,
          color: palettes[idx % palettes.length],
        };
      }),
    [count, tone]
  );

  if (!active || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
    >
      {petals.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 24 24"
          className="absolute -top-8"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{ y: -24, x: 0, rotate: p.rotate, opacity: 0 }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, p.drift, -p.drift * 0.4, p.drift * 0.6],
            rotate: [p.rotate, p.rotate + 210],
            opacity: [0, 0.85, 0.75, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M12 2 C17 6, 20 13, 12 22 C4 13, 7 6, 12 2 Z"
            fill={p.color}
          />
        </motion.svg>
      ))}
    </div>
  );
}
