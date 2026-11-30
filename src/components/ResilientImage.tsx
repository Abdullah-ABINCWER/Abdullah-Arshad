import { useEffect, useRef, useState } from 'react';
import {
  type ImageFitMode,
  resolveImagePresentation,
} from '../data/mediaAssets';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  frameClassName?: string;
  aspectClassName?: string;
  fit?: ImageFitMode;
  positionClassName?: string;
  backdropClassName?: string;
  paddingClassName?: string;
  framed?: boolean;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  variant?: 'light' | 'dark';
  loading?: 'lazy' | 'eager';
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  frameClassName = '',
  aspectClassName,
  fit,
  positionClassName,
  backdropClassName,
  paddingClassName,
  framed = false,
  fallbackTitle,
  fallbackSubtitle,
  variant = 'dark',
  loading = 'eager',
  priority = false,
}: ResilientImageProps) {
  const spec = resolveImagePresentation(src);
  const resolvedFit = fit ?? spec.fit;
  const resolvedPosition = positionClassName ?? spec.positionClassName;
  const resolvedAspect = aspectClassName ?? spec.aspectClassName;
  const resolvedBackdrop = backdropClassName ?? spec.backdropClassName;
  const resolvedPadding = paddingClassName ?? spec.paddingClassName ?? '';
  const resolvedLoading = priority ? 'eager' : loading;

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(Boolean(imgRef.current?.complete && imgRef.current.naturalWidth > 0));
  }, [src]);

  if (hasError || !src) {
    const isDark = variant === 'dark';
    const fallbackBox = (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-5 sm:p-6 text-center overflow-hidden w-full h-full ${
          isDark
            ? 'bg-[#0B1118] text-[#A8B1BB]'
            : 'bg-[#E3E7EC] text-[#3B4652]'
        } ${!framed ? className : ''}`}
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

    if (framed) {
      return (
        <div className={`relative w-full overflow-hidden ${resolvedAspect} ${frameClassName}`}>
          {fallbackBox}
        </div>
      );
    }

    return fallbackBox;
  }

  const fitClass = resolvedFit === 'contain' ? 'object-contain' : 'object-cover';

  const imgElement = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={resolvedLoading}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`w-full h-full ${fitClass} ${resolvedPosition} transition-[opacity,transform] duration-500 ease-out ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );

  const innerRingClass =
    variant === 'dark'
      ? 'after:pointer-events-none after:absolute after:inset-0 after:ring-1 after:ring-inset after:ring-[#F0F2F4]/[0.05]'
      : 'after:pointer-events-none after:absolute after:inset-0 after:ring-1 after:ring-inset after:ring-[#101923]/[0.06]';

  if (framed) {
    return (
      <div
        className={`relative w-full overflow-hidden ${resolvedAspect} ${resolvedBackdrop} ${resolvedPadding} ${innerRingClass} ${frameClassName}`}
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-300 ${
              variant === 'dark' ? 'bg-[#0E1620]' : 'bg-[#E2E7EE]'
            }`}
          />
        )}
        {imgElement}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${resolvedBackdrop} ${resolvedPadding}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-300 ${
            variant === 'dark' ? 'bg-[#0E1620]' : 'bg-[#E2E7EE]'
          }`}
        />
      )}
      {imgElement}
    </div>
  );
}
