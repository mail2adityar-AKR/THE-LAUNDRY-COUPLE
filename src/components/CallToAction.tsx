import { ArrowRight } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import BrandLogo from './BrandLogo';

export default function CallToAction() {
  return (
    <section className="px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#12355B] via-[#12355B] to-[#0D2744] px-6 py-14 text-center sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* Subtle laundry-inspired line-art SVG accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="pointer-events-none absolute -left-8 -top-6 h-48 w-48 text-[#65BDE3]/18 sm:h-64 sm:w-64"
        >
          <circle cx="110" cy="110" r="88" />
          <circle cx="110" cy="110" r="56" />
          <circle cx="110" cy="110" r="24" />
          <path d="M58 106c14-18 32-18 46 0s32 18 46 0" strokeLinecap="round" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 text-[#A8DCD1]/18 sm:h-72 sm:w-72"
        >
          <path d="M120 48a14 14 0 1 1 14 14c0 8-6 12-14 18" />
          <path d="M44 138 120 86l76 52" />
          <rect x="44" y="138" width="152" height="16" rx="8" />
          <path d="M72 178h96M88 196h64" />
        </svg>

        <div className="relative z-10 mx-auto max-w-2xl">
          <BrandLogo
            variant="mark"
            className="mx-auto mb-6 h-20 w-20 rounded-2xl shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
          />
          <h2 className="text-balance font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-extrabold leading-tight tracking-tight text-white">
            Fresh Clothes. Less Stress.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#EBF6FC]/90 sm:text-[17px]">
            Let {businessConfig.name} take care of your laundry while you enjoy
            more time for the things that matter.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-7 py-3 text-sm font-bold text-[#12355B] transition-colors duration-150 hover:bg-[#EBF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
