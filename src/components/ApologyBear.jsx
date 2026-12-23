import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Original minimal illustrated teddy bear holding a paper heart.
 * Warm storybook aesthetic in muted taupe, cream, and blush rose.
 */
export default function ApologyBear({ className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex justify-center ${className}`}
    >
      <svg
        viewBox="0 0 200 185"
        className="w-36 h-36 sm:w-44 sm:h-44 overflow-visible"
        role="img"
        aria-label="Illustrated teddy bear gently holding a paper heart"
      >
        <defs>
          <radialGradient id="bearShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3A2B2E" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#3A2B2E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="100" cy="168" rx="52" ry="9" fill="url(#bearShadow)" />

        {/* Subtle swaying bear body */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '100px', originY: '165px' }}
        >
          {/* Ears */}
          <circle cx="67" cy="52" r="17" fill="#C9B3A3" stroke="#6E574C" strokeWidth="1.4" />
          <circle cx="67" cy="52" r="9.5" fill="#E8D2CC" />
          <circle cx="133" cy="52" r="17" fill="#C9B3A3" stroke="#6E574C" strokeWidth="1.4" />
          <circle cx="133" cy="52" r="9.5" fill="#E8D2CC" />

          {/* Legs */}
          <ellipse cx="75" cy="154" rx="18" ry="13" fill="#C9B3A3" stroke="#6E574C" strokeWidth="1.4" />
          <ellipse cx="125" cy="154" rx="18" ry="13" fill="#C9B3A3" stroke="#6E574C" strokeWidth="1.4" />
          <ellipse cx="75" cy="156" rx="9" ry="6.5" fill="#E8D2CC" />
          <ellipse cx="125" cy="156" rx="9" ry="6.5" fill="#E8D2CC" />

          {/* Torso */}
          <ellipse cx="100" cy="126" rx="36" ry="34" fill="#D2BEB0" stroke="#6E574C" strokeWidth="1.4" />
          <ellipse cx="100" cy="129" rx="22" ry="20" fill="#EAE0D7" />

          {/* Head */}
          <ellipse cx="100" cy="76" rx="38" ry="32" fill="#D6C3B5" stroke="#6E574C" strokeWidth="1.4" />

          {/* Snout */}
          <ellipse cx="100" cy="86" rx="14.5" ry="10.5" fill="#F2EAE3" stroke="#6E574C" strokeWidth="1" />
          {/* Gentle blush cheeks */}
          <ellipse cx="75" cy="86" rx="7" ry="4" fill="#E5B6C1" opacity="0.55" />
          <ellipse cx="125" cy="86" rx="7" ry="4" fill="#E5B6C1" opacity="0.55" />

          {/* Apologetic eyes (soft downward curved lids) */}
          <path d="M 80 72 Q 84 68 88 72" stroke="#4D3A34" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M 112 72 Q 116 68 120 72" stroke="#4D3A34" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="84" cy="74.5" r="2.2" fill="#4D3A34" />
          <circle cx="116" cy="74.5" r="2.2" fill="#4D3A34" />

          {/* Nose & gentle sorry smile */}
          <path d="M 96 81.5 Q 100 79.5 104 81.5 Q 102 85.5 100 86 Q 98 85.5 96 81.5 Z" fill="#5D473F" />
          <path d="M 100 86 L 100 89.5" stroke="#5D473F" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 94.5 91 Q 100 94 105.5 91" stroke="#5D473F" strokeWidth="1.2" strokeLinecap="round" fill="none" />

          {/* Arms hugging paper heart */}
          <path
            d="M 65 113 C 54 122, 62 138, 82 132"
            fill="#C9B3A3"
            stroke="#6E574C"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 135 113 C 146 122, 138 138, 118 132"
            fill="#C9B3A3"
            stroke="#6E574C"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Gently pulsing folded paper heart */}
          <motion.g
            animate={prefersReduced ? undefined : { scale: [1, 1.06, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '100px', originY: '124px' }}
          >
            <path
              d="M100 144 C98 142 78 130 78 117 C78 109 84 104 91 104 C95.5 104 98.5 106.8 100 110 C101.5 106.8 104.5 104 109 104 C116 104 122 109 122 117 C122 130 102 142 100 144 Z"
              fill="#F3DCE2"
              stroke="#B87382"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Delicate paper fold crease */}
            <path
              d="M 100 110 L 100 143"
              stroke="#B87382"
              strokeWidth="0.7"
              strokeDasharray="2 2.5"
              opacity="0.55"
            />
            <text
              x="100"
              y="125"
              textAnchor="middle"
              fontFamily="Caveat, cursive"
              fontSize="11.5"
              fill="#703846"
            >
              sorry
            </text>
          </motion.g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
