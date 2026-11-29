import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  variant?: 'light' | 'dark';
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  variant = 'dark',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    const isDark = variant === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-5 sm:p-6 text-center overflow-hidden ${
          isDark
            ? 'bg-[#0B1118] text-[#A8B1BB]'
            : 'bg-[#E3E7EC] text-[#3B4652]'
        } ${className}`}
      >
        <div
          className={`w-10 h-10 border flex items-center justify-center mb-3 shrink-0 ${
            isDark
              ? 'border-[#354452] text-[#72C9E8]'
              : 'border-[#C4CCD4] text-[#477DFF]'
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="1" />
            <path d="M3 16l5-5 4 4 3-3 6 6" />
            <circle cx="8.5" cy="8.5" r="1.5" />
          </svg>
        </div>
        <span
          className={`font-display text-base sm:text-lg font-semibold leading-snug ${
            isDark ? 'text-[#F0F2F4]' : 'text-[#101923]'
          }`}
        >
          {fallbackTitle ?? alt}
        </span>
        {fallbackSubtitle && (
          <span
            className={`mt-1.5 max-w-md font-mono text-[11px] leading-relaxed ${
              isDark ? 'text-[#A8B1BB]' : 'text-[#4A5562]'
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
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
