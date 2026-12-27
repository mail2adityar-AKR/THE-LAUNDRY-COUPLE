import { useState } from 'react';
import { businessConfig } from '../config/businessConfig';

interface BrandLogoProps {
  /** "mark" renders the TLC diamond emblem; "full" renders the complete logo lockup with name and tagline. */
  variant?: 'mark' | 'full';
  className?: string;
}

export default function BrandLogo({
  variant = 'mark',
  className = '',
}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  const src =
    variant === 'full' ? businessConfig.logoFullUrl : businessConfig.logoUrl;

  if (hasError || !src) {
    return (
      <span
        className={`flex items-center justify-center rounded-xl bg-[#12355B] font-display text-xs font-extrabold tracking-wide text-[#A8DCD1] ${className}`}
        aria-label={businessConfig.name}
      >
        TLC
      </span>
    );
  }

  return (
    <div
      className={`overflow-hidden bg-[#12355B] ring-1 ring-[#D4AF37]/30 ${
        variant === 'full' ? 'aspect-square rounded-2xl shadow-lg' : 'aspect-square rounded-xl'
      } ${className}`}
    >
      <img
        src={src}
        alt={
          variant === 'full'
            ? `${businessConfig.name} — ${businessConfig.tagline}`
            : `${businessConfig.name} Logo`
        }
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
