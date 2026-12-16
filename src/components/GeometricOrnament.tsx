import React from 'react';

export function KhatamStarSVG({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="24"
        y="24"
        width="72"
        height="72"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="24"
        y="24"
        width="72"
        height="72"
        rx="4"
        transform="rotate(45 60 60)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      <polygon
        points="60,44 65,55 76,60 65,65 60,76 55,65 44,60 55,55"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

export function BookmarkRibbonSVG({ className = 'w-5 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 34" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3 2C3 0.89543 3.89543 0 5 0H19C20.1046 0 21 0.89543 21 2V32.2C21 33.0319 20.0445 33.5011 19.3869 32.9918L12 27.2727L4.61313 32.9918C3.95547 33.5011 3 33.0319 3 32.2V2Z" />
    </svg>
  );
}

export function AnimatedCalligraphyTitle({ size = 'lg' }: { size?: 'lg' | 'md' }) {
  return (
    <div className="relative inline-flex flex-col items-center justify-center select-none">
      <div className="relative flex items-center justify-center">
        <KhatamStarSVG
          className={`${
            size === 'lg' ? 'w-20 h-20' : 'w-14 h-14'
          } text-amber-600/20 dark:text-amber-400/20 animate-khatam-slow absolute`}
        />
        <span
          className={`font-arabic animate-calligraphy text-gold-shimmer font-bold tracking-normal ${
            size === 'lg' ? 'text-5xl sm:text-6xl md:text-7xl px-6 py-2' : 'text-4xl sm:text-5xl px-4 py-1'
          }`}
          lang="ar"
          dir="rtl"
        >
          حَيَّا نَقْرَأْ
        </span>
      </div>
    </div>
  );
}
