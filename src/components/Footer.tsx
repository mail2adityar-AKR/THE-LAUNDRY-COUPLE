import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { businessConfig, PLACEHOLDER_LABELS } from '../config/businessConfig';
import { isConfiguredValue } from '../utils/whatsapp';
import BrandLogo from './BrandLogo';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Customer Reviews', href: '#reviews' },
  { label: 'Contact Us', href: '#contact' },
];

const footerServices = [
  'Wash & Fold',
  'Wash & Iron',
  'Dry Cleaning',
  'Steam Ironing',
  'Garment Care',
];

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4.5 w-4.5"
    >
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.5V21h3.3Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4.5 w-4.5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const hasPhone = isConfiguredValue(
    businessConfig.phoneDisplay,
    PLACEHOLDER_LABELS.phone
  );
  const hasEmail = isConfiguredValue(
    businessConfig.email,
    PLACEHOLDER_LABELS.email
  );
  const hasAddress = isConfiguredValue(
    businessConfig.address,
    PLACEHOLDER_LABELS.address
  );

  const hasFacebook = businessConfig.socialLinks.facebook.trim().length > 0;
  const hasInstagram = businessConfig.socialLinks.instagram.trim().length > 0;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D2744] text-[#EBF6FC]">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <a href="#home" className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65BDE3] rounded-2xl">
              <BrandLogo variant="full" className="w-36 sm:w-40" />
            </a>
            <p className="mt-4 font-display text-base font-extrabold tracking-tight text-white">
              {businessConfig.name}
            </p>
            <p className="mt-1 text-sm font-medium text-[#A8DCD1]">
              {businessConfig.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#EBF6FC]/80">
              {businessConfig.description}
            </p>

            {/* Social Media */}
            <div className="mt-5 flex items-center gap-3">
              {hasFacebook ? (
                <a
                  href={businessConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${businessConfig.name} on Facebook`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-[#65BDE3] hover:text-[#0D2744]"
                >
                  <FacebookIcon />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Facebook link will be activated once provided"
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl bg-white/5 text-white/40"
                >
                  <FacebookIcon />
                </span>
              )}

              {hasInstagram ? (
                <a
                  href={businessConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${businessConfig.name} on Instagram`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-[#65BDE3] hover:text-[#0D2744]"
                >
                  <InstagramIcon />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Instagram link will be activated once provided"
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl bg-white/5 text-white/40"
                >
                  <InstagramIcon />
                </span>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#EBF6FC]/80 transition-colors hover:text-[#65BDE3]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerServices.map((label) => (
                <li key={label}>
                  <a
                    href="#services"
                    className="text-[#EBF6FC]/80 transition-colors hover:text-[#65BDE3]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EBF6FC]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#65BDE3]" aria-hidden="true" />
                <span>
                  {hasPhone && businessConfig.phoneHref ? (
                    <a
                      href={`tel:${businessConfig.phoneHref}`}
                      className="hover:text-white"
                    >
                      {businessConfig.phoneDisplay}
                    </a>
                  ) : (
                    businessConfig.phoneDisplay
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#65BDE3]" aria-hidden="true" />
                <span className="break-words">
                  {hasEmail ? (
                    <a
                      href={`mailto:${businessConfig.email}`}
                      className="hover:text-white"
                    >
                      {businessConfig.email}
                    </a>
                  ) : (
                    businessConfig.email
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#65BDE3]" aria-hidden="true" />
                <span className={hasAddress ? 'text-[#EBF6FC]/85' : 'text-[#EBF6FC]/60'}>
                  {businessConfig.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with copyright and Back to top button */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-8 sm:flex-row">
          <p className="text-center text-xs text-[#EBF6FC]/75 sm:text-left">
            © 2026 {businessConfig.name}. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65BDE3]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
