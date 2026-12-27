import {
  buildGeneralMessage,
  buildWhatsAppUrl,
  hasConfiguredWhatsApp,
} from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

interface HowItWorksProps {
  onWhatsAppClick: (message: string, title?: string) => void;
}

const steps = [
  {
    number: '01',
    title: 'Contact Us',
    description: 'Connect with our team through WhatsApp or phone.',
  },
  {
    number: '02',
    title: 'Share Your Requirements',
    description: 'Tell us about your garments and the services you need.',
  },
  {
    number: '03',
    title: 'Professional Cleaning',
    description: 'Your clothes receive appropriate cleaning and garment care.',
  },
  {
    number: '04',
    title: 'Fresh Clothes, Ready to Wear',
    description: 'Receive clean, fresh and professionally finished garments.',
  },
];

export default function HowItWorks({ onWhatsAppClick }: HowItWorksProps) {
  const defaultMessage = buildGeneralMessage();
  const isConfigured = hasConfiguredWhatsApp();
  const whatsappUrl = buildWhatsAppUrl(defaultMessage);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isConfigured) {
      e.preventDefault();
      onWhatsAppClick(defaultMessage, 'Get Started on WhatsApp');
    }
  };

  return (
    <section
      id="how-it-works"
      className="border-t border-[#12355B]/8 bg-[#EBF6FC]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#12355B]">How It Works</p>
            <h2 className="text-balance mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#12355B]">
              Laundry Made Simple
            </h2>
          </div>

          <a
            href={whatsappUrl}
            target={isConfigured ? '_blank' : undefined}
            rel={isConfigured ? 'noopener noreferrer' : undefined}
            onClick={handleClick}
            className="inline-flex min-h-[46px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#178A45] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Get Started on WhatsApp</span>
          </a>
        </div>

        {/* 4-step horizontal timeline on desktop, vertical on mobile */}
        <ol className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.number} className="relative flex flex-col">
              {/* Connector line on desktop */}
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-14 right-[-1rem] top-6 h-px bg-[#12355B]/15"
                />
              )}

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[#12355B]/12 bg-white font-display text-base font-bold tabular-nums text-[#12355B]">
                {step.number}
              </div>

              <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#12355B]">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#526475]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
