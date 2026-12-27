import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { buildGeneralMessage, buildWhatsAppUrl, hasConfiguredWhatsApp } from '../utils/whatsapp';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';

interface NavbarProps {
  onWhatsAppClick: (message: string, title?: string) => void;
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Customer Reviews', href: '#reviews' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar({ onWhatsAppClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const defaultMessage = buildGeneralMessage();
  const isConfigured = hasConfiguredWhatsApp();
  const whatsappUrl = buildWhatsAppUrl(defaultMessage);

  const handleWhatsAppAction = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isConfigured) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onWhatsAppClick(defaultMessage, 'Chat on WhatsApp');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#12355B]/10 bg-white/95 backdrop-blur-md'
          : 'border-b border-[#12355B]/6 bg-[#F8FBFD]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12355B]"
        >
          <BrandLogo variant="mark" className="h-10 w-10 shrink-0" />
          <span className="font-display text-sm font-extrabold tracking-tight text-[#12355B] sm:text-base">
            {businessConfig.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#243342] transition-colors duration-150 hover:text-[#12355B] hover:underline hover:underline-offset-8 hover:decoration-[#65BDE3] hover:decoration-2 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12355B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp action */}
        <div className="hidden shrink-0 lg:flex">
          <a
            href={whatsappUrl}
            target={isConfigured ? '_blank' : undefined}
            rel={isConfigured ? 'noopener noreferrer' : undefined}
            onClick={handleWhatsAppAction}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#178A45] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#12355B] transition-colors hover:bg-[#EBF6FC] focus-visible:outline-2 focus-visible:outline-[#12355B] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#12355B]/10 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#12355B]/6 text-[15px] font-medium text-[#243342] transition-colors last:border-b-0 hover:text-[#12355B]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target={isConfigured ? '_blank' : undefined}
            rel={isConfigured ? 'noopener noreferrer' : undefined}
            onClick={handleWhatsAppAction}
            className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#178A45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#127138]"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            <span>Book on WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
