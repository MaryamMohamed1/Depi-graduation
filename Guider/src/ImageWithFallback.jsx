import { useEffect, useState } from 'react';

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon = 'landscape',
  fallbackSrc = '/assets/images/dest_giza_pyramids_1796912129886.jpg',
}) {
  const [hasError, setHasError] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    setHasError(false);
    setFallbackActive(false);
  }, [src]);

  const normalizedSrc =
    typeof src === 'string' && src.startsWith('/src/assets/')
      ? src.replace('/src/', '/')
      : src;

  const effectiveSrc =
    fallbackActive && !hasError ? fallbackSrc : normalizedSrc;

  if (hasError || !effectiveSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-container via-surface-container-low to-secondary-container dark:from-dark-primary-container dark:via-dark-surface-container-low dark:to-dark-secondary-container text-primary dark:text-dark-primary p-4 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-3xl text-secondary dark:text-dark-secondary"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        {fallbackTitle && (
          <span className="font-headline text-label-md text-on-surface/80 dark:text-dark-on-surface/80 max-w-[180px] truncate">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => {
        if (!fallbackActive && fallbackSrc && effectiveSrc !== fallbackSrc) {
          setFallbackActive(true);
        } else {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}
