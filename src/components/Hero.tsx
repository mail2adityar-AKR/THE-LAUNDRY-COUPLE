import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { buildGeneralMessage, buildWhatsAppUrl, hasConfiguredWhatsApp } from '../utils/whatsapp';
import ImageWithFallback from './ImageWithFallback';
import WhatsAppIcon from './WhatsAppIcon';

interface HeroProps {
  onWhatsAppClick: (message: string, title?: string) => void;
}

const trustHighlights = [
  { label: 'Professional Fabric Care', icon: Sparkles },
  { label: 'Hygienic Cleaning', icon: ShieldCheck },
  { label: 'Convenient Service', icon: CheckCircle2 },
];

export default function Hero({ onWhatsAppClick }: HeroProps) {
  const defaultMessage = buildGeneralMessage();
  const isConfigured = hasConfiguredWhatsApp();
  const whatsappUrl = buildWhatsAppUrl(defaultMessage);

  const handleWhatsAppAction = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isConfigured) {
      e.preventDefault();
      onWhatsAppClick(defaultMessage, 'Book on WhatsApp');
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#EBF6FC]/55 via-[#F8FBFD] to-[#F8FBFD]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="animate-fade-up text-sm font-medium tracking-wide text-[#12355B]">
              {businessConfig.name}
              <span className="mx-2 text-[#65BDE3]" aria-hidden="true">
                ·
              </span>
              <span className="font-normal text-[#526475]">
                {businessConfig.tagline}
              </span>
            </p>

            <h1 className="animate-fade-up text-balance mt-4 font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#12355B]">
              Professional Laundry &amp; Dry Cleaning Services
            </h1>

            <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-[#526475] sm:text-[17px]">
              Experience freshness, cleanliness and professional care with{' '}
              <span className="font-semibold text-[#243342]">
                {businessConfig.name}
              </span>
              . From everyday clothing to delicate garments, we make laundry
              simple, convenient and stress-free.
            </p>

            <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target={isConfigured ? '_blank' : undefined}
                rel={isConfigured ? 'noopener noreferrer' : undefined}
                onClick={handleWhatsAppAction}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#178A45] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Book on WhatsApp</span>
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-white px-6 py-3 text-sm font-semibold text-[#12355B] transition-colors duration-150 hover:border-[#12355B]/30 hover:bg-[#EBF6FC]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12355B]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Three quiet unboxed trust highlights */}
            <div className="mt-10 border-t border-[#12355B]/10 pt-6">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {trustHighlights.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 text-sm font-medium text-[#243342]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#12355B]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Full-height hero photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl shadow-[0_20px_50px_-24px_rgba(18,53,91,0.28)]">
              <ImageWithFallback
                src={businessConfig.images.hero}
                alt={businessConfig.images.heroAlt}
                loading="eager"
                fallbackTitle={businessConfig.name}
                containerClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[460px]"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
