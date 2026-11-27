import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  variant?: 'ivory' | 'evergreen';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  variant = 'ivory',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    const isDark = variant === 'evergreen';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-5 sm:p-6 text-center overflow-hidden ${
          isDark
            ? 'bg-[#0A1D17] text-[#A6B59F]'
            : 'bg-[#DCD8CB] text-[#4A5349]'
        } ${className}`}
      >
        <div
          className={`w-10 h-10 border flex items-center justify-center mb-3 shrink-0 ${
            isDark
              ? 'border-[#244B3D] text-[#D5B477]'
              : 'border-[#B9B3A1] text-[#193C30]'
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="1" />
            <path d="M3 16l5-5 4 4 3-3 6 6" />
            <circle cx="8.5" cy="8.5" r="1.5" />
          </svg>
        </div>
        <span
          className={`font-serif text-base sm:text-lg font-medium leading-snug ${
            isDark ? 'text-[#F3F0E7]' : 'text-[#102B23]'
          }`}
        >
          {fallbackTitle ?? alt}
        </span>
        {fallbackSubtitle && (
          <span
            className={`mt-1.5 max-w-md font-mono text-[11px] leading-relaxed ${
              isDark ? 'text-[#A6B59F]/90' : 'text-[#4A5349]'
            }`}
          >
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
