import {
  Award,
  BedDouble,
  Droplets,
  Shirt,
  Sparkles,
  Truck,
  Waves,
  Wind,
  ArrowUpRight,
} from 'lucide-react';
import { businessConfig, type ServiceItem } from '../config/businessConfig';
import {
  buildGeneralMessage,
  buildWhatsAppUrl,
  hasConfiguredWhatsApp,
} from '../utils/whatsapp';
import ImageWithFallback from './ImageWithFallback';
import WhatsAppIcon from './WhatsAppIcon';

interface ServicesProps {
  onWhatsAppClick: (message: string, title?: string) => void;
}

const iconMap = {
  waves: Waves,
  shirt: Shirt,
  sparkles: Sparkles,
  wind: Wind,
  award: Award,
  'bed-double': BedDouble,
  droplets: Droplets,
  truck: Truck,
};

function ServiceEnquireLink({
  service,
  onWhatsAppClick,
}: {
  service: ServiceItem;
  onWhatsAppClick: (message: string, title?: string) => void;
}) {
  const message = buildGeneralMessage(service.title);
  const isConfigured = hasConfiguredWhatsApp();
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isConfigured) {
      e.preventDefault();
      onWhatsAppClick(message, `Enquire: ${service.title}`);
    }
  };

  return (
    <a
      href={whatsappUrl}
      target={isConfigured ? '_blank' : undefined}
      rel={isConfigured ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className="group/link mt-auto inline-flex min-h-[40px] w-fit items-center gap-2 pt-5 text-sm font-semibold text-[#178A45] transition-colors duration-150 hover:text-[#127138] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#178A45]"
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>Enquire on WhatsApp</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export default function Services({ onWhatsAppClick }: ServicesProps) {
  const featuredServices = businessConfig.services.filter((s) => s.featured && s.image);
  const additionalServices = businessConfig.services.filter((s) => !s.featured || !s.image);

  return (
    <section
      id="services"
      className="border-t border-[#12355B]/8 bg-[#F8FBFD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#12355B]">Our Services</p>
          <h2 className="text-balance mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#12355B]">
            Our Laundry &amp; Dry Cleaning Services
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#526475] sm:text-base">
            From everyday laundry to delicate garment care, discover services
            designed to keep your clothes fresh, clean and ready to wear.
          </p>
        </div>

        {/* Featured photographic services (01–04) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#12355B]/10 bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <ImageWithFallback
                src={service.image || ''}
                alt={service.imageAlt || service.title}
                fallbackTitle={service.title}
                containerClassName="aspect-[4/3] w-full"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#12355B]">
                  <span className="mr-2 tabular-nums font-semibold text-[#65BDE3]">
                    {service.number}.
                  </span>
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#526475]">
                  {service.description}
                </p>
                <ServiceEnquireLink
                  service={service}
                  onWhatsAppClick={onWhatsAppClick}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Additional specialized services (05–08) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {additionalServices.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.id}
                className="flex h-full flex-col rounded-2xl border border-[#12355B]/10 bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF6FC] text-[#12355B]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <span className="tabular-nums font-display text-xs font-semibold text-[#526475]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#12355B]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526475]">
                  {service.description}
                </p>

                <ServiceEnquireLink
                  service={service}
                  onWhatsAppClick={onWhatsAppClick}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
