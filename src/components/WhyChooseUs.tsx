import {
  CheckCheck,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Shirt,
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

const reasons = [
  {
    title: 'Quality Cleaning',
    description:
      'We focus on delivering clean, fresh and professionally maintained garments.',
    icon: Sparkles,
  },
  {
    title: 'Fabric Care',
    description:
      'Every garment deserves appropriate care based on its fabric and cleaning requirements.',
    icon: Shirt,
  },
  {
    title: 'Hygienic Process',
    description:
      'Cleanliness and hygiene remain central to our laundry services.',
    icon: ShieldCheck,
  },
  {
    title: 'Convenient Experience',
    description:
      'Simple communication and easy service enquiries through WhatsApp.',
    icon: MessageCircle,
  },
  {
    title: 'Customer-Focused Service',
    description:
      'Friendly support and attention to individual customer requirements.',
    icon: HeartHandshake,
  },
  {
    title: 'Professional Finishing',
    description:
      'Fresh, neatly folded and professionally finished clothing.',
    icon: CheckCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="border-t border-[#12355B]/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#12355B]">Why Choose Us</p>
          <h2 className="text-balance mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#12355B]">
            Why Choose {businessConfig.name}?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-[#12355B]/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ title, description, icon: Icon }) => (
            <div key={title} className="flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF9F6] text-[#12355B]">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#12355B]">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#526475]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
