import {
  buildGeneralMessage,
  buildWhatsAppUrl,
  hasConfiguredWhatsApp,
} from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  onWhatsAppClick: (message: string, title?: string) => void;
}

export default function FloatingWhatsApp({
  onWhatsAppClick,
}: FloatingWhatsAppProps) {
  const message = buildGeneralMessage();
  const isConfigured = hasConfiguredWhatsApp();
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isConfigured) {
      e.preventDefault();
      onWhatsAppClick(message, 'Book on WhatsApp');
    }
  };

  return (
    <a
      href={whatsappUrl}
      target={isConfigured ? '_blank' : undefined}
      rel={isConfigured ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      aria-label="Chat with THE LAUNDRY COUPLE on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center gap-2 rounded-full bg-[#178A45] text-white shadow-[0_10px_28px_-6px_rgba(23,138,69,0.55)] transition-transform duration-150 hover:scale-105 hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45] sm:h-12 sm:w-auto sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0 sm:h-5 sm:w-5" />
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
