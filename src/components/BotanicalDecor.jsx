import React from 'react';

export function PressedFlowerCorner({ position = 'top-left', tone = 'light', className = '' }) {
  const strokeMain = tone === 'dark' ? '#E5C5CD' : '#B87382';
  const strokeLeaf = tone === 'dark' ? '#CFC5DC' : '#8C81A0';
  const fillPetal = tone === 'dark' ? 'rgba(240, 220, 225, 0.14)' : 'rgba(240, 220, 225, 0.55)';
  const fillLavender = tone === 'dark' ? 'rgba(207, 197, 220, 0.14)' : 'rgba(230, 224, 238, 0.65)';
  const goldDot = tone === 'dark' ? '#E5D5B8' : '#C8A878';

  const positionClasses = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 -scale-x-100',
    'bottom-left': 'bottom-0 left-0 -scale-y-100',
    'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none select-none fixed z-0 w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 opacity-75 ${positionClasses[position]} ${className}`}
    >
      {/* Curved main stem */}
      <path
        d="M -6 140 C 24 102, 56 64, 118 28"
        stroke={strokeLeaf}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Secondary lavender stem */}
      <path
        d="M 16 176 C 30 128, 42 86, 62 24"
        stroke={strokeLeaf}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Delicate leaves */}
      <path
        d="M 30 98 C 12 92, 8 74, 22 68 C 30 78, 34 88, 30 98 Z"
        fill={fillLavender}
        stroke={strokeLeaf}
        strokeWidth="0.8"
      />
      <path
        d="M 60 66 C 64 46, 84 40, 88 54 C 78 62, 70 66, 60 66 Z"
        fill={fillLavender}
        stroke={strokeLeaf}
        strokeWidth="0.8"
      />
      <path
        d="M 46 112 C 62 110, 74 124, 62 134 C 52 126, 48 119, 46 112 Z"
        fill={fillLavender}
        stroke={strokeLeaf}
        strokeWidth="0.8"
      />
      {/* Small pressed blossom */}
      <g transform="translate(106, 36)">
        <ellipse cx="0" cy="-10" rx="6" ry="10" fill={fillPetal} stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="9.5" cy="-3" rx="6" ry="10" transform="rotate(72 9.5 -3)" fill={fillPetal} stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="6" cy="8" rx="6" ry="10" transform="rotate(144 6 8)" fill={fillPetal} stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="-6" cy="8" rx="6" ry="10" transform="rotate(-144 -6 8)" fill={fillPetal} stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="-9.5" cy="-3" rx="6" ry="10" transform="rotate(-72 -9.5 -3)" fill={fillPetal} stroke={strokeMain} strokeWidth="0.85" />
        <circle cx="0" cy="0" r="3" fill={goldDot} opacity="0.85" />
      </g>
      {/* Lavender buds */}
      <ellipse cx="61" cy="24" rx="2.8" ry="5" transform="rotate(-12 61 24)" fill={fillLavender} stroke={strokeLeaf} strokeWidth="0.7" />
      <ellipse cx="56" cy="36" rx="2.8" ry="4.5" transform="rotate(-24 56 36)" fill={fillLavender} stroke={strokeLeaf} strokeWidth="0.7" />
      <ellipse cx="65" cy="40" rx="2.5" ry="4.5" transform="rotate(16 65 40)" fill={fillLavender} stroke={strokeLeaf} strokeWidth="0.7" />
    </svg>
  );
}

export function HandDrawnHeart({ className = 'w-5 h-5', stroke = '#B87382', fill = 'none' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 30"
      fill={fill}
      className={className}
    >
      <path
        d="M16 26.5C15.2 25.8 5.2 18.2 4.3 10.6C3.7 5.8 7.5 2.7 11.4 3.4C13.8 3.8 15.2 5.6 16 7.3C17 5.4 18.9 3.6 21.5 3.6C25.3 3.6 28.4 6.8 27.6 11.5C26.5 18.3 17.5 24.9 16 26.5Z"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DividerSprig({ tone = 'light', className = '' }) {
  const line = tone === 'dark' ? 'rgba(229, 213, 184, 0.35)' : 'rgba(200, 168, 120, 0.48)';
  const heart = tone === 'dark' ? '#E5C5CD' : '#B87382';
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-10 sm:w-16" style={{ backgroundColor: line }} />
      <HandDrawnHeart className="w-4 h-4 opacity-80" stroke={heart} />
      <span className="h-px w-10 sm:w-16" style={{ backgroundColor: line }} />
    </div>
  );
}
