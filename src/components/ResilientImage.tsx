import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  variant?: 'avatar' | 'banner';
}

// URLs that already failed once in this session (e.g. expired hotlinks
// returning 403) are remembered so remounts never re-request them.
const failedSrcs = new Set<string>();

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackText,
  variant = 'avatar',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed || failedSrcs.has(src);

  if (showFallback) {
    if (variant === 'banner') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-soft via-surface-2 to-surface text-ink-2 p-4 ${className}`}
        >
          <span className="material-symbols-outlined text-[28px] text-primary mb-1" aria-hidden="true">
            wb_sunny
          </span>
          <span className="font-label text-label-sm text-ink-2 text-center">
            {fallbackText || alt}
          </span>
        </div>
      );
    }

    const initials = (fallbackText || alt || 'U')
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-primary-soft text-on-primary-soft font-label font-semibold select-none ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src) failedSrcs.add(src);
        setFailed(true);
      }}
      className={className}
    />
  );
}
