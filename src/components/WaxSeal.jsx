import React from 'react';
import { motion } from 'framer-motion';

export default function WaxSeal({
  label = '24·12',
  size = 64,
  onClick,
  ariaLabel = 'Wax seal',
  broken = false,
  className = '',
}) {
  const Component = onClick ? motion.button : motion.div;

  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={onClick ? ariaLabel : undefined}
      whileHover={onClick ? { scale: 1.06 } : undefined}
      whileTap={onClick ? { scale: 0.94 } : undefined}
      animate={broken ? { scale: 0.82, opacity: 0, y: 12 } : { scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: size, height: size }}
      className={`relative rounded-full flex items-center justify-center shadow-seal select-none ${
        onClick ? 'cursor-pointer' : 'pointer-events-none'
      } ${className}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <defs>
          <radialGradient id="waxGrad" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#C98897" />
            <stop offset="52%" stopColor="#A65E6E" />
            <stop offset="100%" stopColor="#7C3F4D" />
          </radialGradient>
        </defs>
        {/* Organic scalloped wax edge */}
        <path
          d="M50 3 C61 2, 70 7, 79 12 C88 18, 95 27, 96 39 C97 50, 96 60, 91 71 C86 81, 78 90, 67 94 C56 97, 45 97, 34 94 C22 90, 13 82, 8 71 C4 60, 2 50, 5 39 C8 27, 15 17, 25 11 C34 6, 42 4, 50 3 Z"
          fill="url(#waxGrad)"
        />
        {/* Inner embossed ring */}
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke="rgba(245, 239, 227, 0.48)"
          strokeWidth="1.4"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke="rgba(90, 38, 50, 0.35)"
          strokeWidth="0.9"
        />
      </svg>
      <span className="relative z-10 font-serif italic text-ivory-50 text-xs sm:text-sm tracking-wider drop-shadow-sm">
        {label}
      </span>
    </Component>
  );
}
