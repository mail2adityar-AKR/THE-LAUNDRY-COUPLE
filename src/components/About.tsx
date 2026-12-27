import { Check } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import ImageWithFallback from './ImageWithFallback';

const highlights = [
  'Professional garment handling',
  'Attention to fabric quality',
  'Hygienic cleaning practices',
  'Friendly customer service',
  'Reliable laundry solutions',
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[#12355B]/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Modern laundry workspace image */}
          <div className="lg:col-span-6">
            <ImageWithFallback
              src={businessConfig.images.about}
              alt={businessConfig.images.aboutAlt}
              fallbackTitle="Modern Laundry Studio"
              containerClassName="aspect-[4/3] w-full rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right column: Narrative and key highlights */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#12355B]">About Us</p>

            <h2 className="text-balance mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#12355B]">
              We Care for Your Clothes Like Our Own
            </h2>

            <p className="mt-5 text-[15px] leading-[1.7] text-[#526475] sm:text-base">
              At {businessConfig.name}, we believe clean clothes make everyday
              life better. Our focus is to provide reliable laundry and
              dry-cleaning services with professional garment care, attention to
              detail and a commitment to customer satisfaction.
            </p>

            <p className="mt-4 text-[15px] leading-[1.7] text-[#526475] sm:text-base">
              Whether it is your everyday clothing, formal wear or delicate
              fabrics, we aim to deliver freshness, cleanliness and quality you
              can trust.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-[#12355B]/10 pt-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#243342]"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF9F6] text-[#12355B]"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
