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

  if (hasError) {
    const isDark = variant === 'evergreen';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-8 text-center ${
          isDark
            ? 'bg-[#0E201A] text-[#A8B6A0]'
            : 'bg-[#E6E2D5] text-[#4E574D]'
        } ${className}`}
      >
        <div
          className={`w-12 h-12 border flex items-center justify-center mb-4 ${
            isDark ? 'border-[#2C5849] text-[#C7A559]' : 'border-[#BDB9A8] text-[#1D4435]'
          }`}
        >
          <svg
            width="22"
            height="22"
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
          className={`font-serif text-lg font-medium ${
            isDark ? 'text-[#F3F0E6]' : 'text-[#142D25]'
          }`}
        >
          {fallbackTitle ?? alt}
        </span>
        {fallbackSubtitle && (
          <span
            className={`mt-1.5 font-mono text-[11px] ${
              isDark ? 'text-[#A8B6A0]/80' : 'text-[#4E574D]'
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
