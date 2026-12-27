import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { buildWhatsAppUrl, hasConfiguredWhatsApp } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

interface WhatsAppModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function WhatsAppModal({
  isOpen,
  title,
  message,
  onClose,
}: WhatsAppModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isConfigured = hasConfiguredWhatsApp();
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2744]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#178A45] text-white">
              <WhatsAppIcon className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="whatsapp-modal-title"
                className="font-display text-lg font-bold text-[#12355B]"
              >
                {title}
              </h3>
              <p className="text-xs text-[#526475]">{businessConfig.name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#526475] transition-colors hover:bg-[#EBF6FC] hover:text-[#12355B] focus-visible:outline-2 focus-visible:outline-[#12355B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#526475]">
          {isConfigured
            ? 'Your WhatsApp enquiry message is ready to send.'
            : 'Our official WhatsApp number is being updated. Your enquiry message is ready below—you can copy it or open WhatsApp to send once the number is active.'}
        </p>

        <div className="mt-4 rounded-xl border border-[#12355B]/12 bg-[#F8FBFD] p-4">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#243342]">
            {message}
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#12355B] transition-colors hover:bg-[#EBF6FC] focus-visible:outline-2 focus-visible:outline-[#12355B]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#178A45]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Message</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#178A45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Open WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
