import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EBF6FC] via-[#F8FBFD] to-[#EFF9F6] text-[#12355B] p-6 text-center ${containerClassName}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#12355B] shadow-xs">
          <Sparkles className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-sm font-semibold tracking-tight text-[#12355B]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EBF6FC]/50 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
