import { useState, type FormEvent } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { businessConfig, PLACEHOLDER_LABELS } from '../config/businessConfig';
import {
  buildEnquiryMessage,
  buildGeneralMessage,
  buildWhatsAppUrl,
  hasConfiguredWhatsApp,
  isConfiguredValue,
} from '../utils/whatsapp';
import GoogleMap from './GoogleMap';
import WhatsAppIcon from './WhatsAppIcon';

interface ContactProps {
  onWhatsAppClick: (message: string, title?: string) => void;
}

export default function Contact({ onWhatsAppClick }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(businessConfig.services[0]?.title || '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const isWhatsAppConfigured = hasConfiguredWhatsApp();
  const hasPhone = isConfiguredValue(
    businessConfig.phoneDisplay,
    PLACEHOLDER_LABELS.phone
  );
  const hasWhatsAppText = isConfiguredValue(
    businessConfig.whatsappDisplay,
    PLACEHOLDER_LABELS.whatsapp
  );
  const hasEmail = isConfiguredValue(
    businessConfig.email,
    PLACEHOLDER_LABELS.email
  );
  const hasAddress = isConfiguredValue(
    businessConfig.address,
    PLACEHOLDER_LABELS.address
  );
  const hasHours = isConfiguredValue(
    businessConfig.workingHours,
    PLACEHOLDER_LABELS.workingHours
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    const preparedMessage = buildEnquiryMessage({
      name,
      phone,
      service,
      message,
    });

    setSubmitted(true);
    onWhatsAppClick(preparedMessage, 'Send Enquiry on WhatsApp');
  };

  const infoRows = [
    {
      label: 'Business Name',
      value: businessConfig.name,
      icon: Building2,
      configured: true,
    },
    {
      label: 'Phone Number',
      value: businessConfig.phoneDisplay,
      icon: Phone,
      configured: hasPhone,
      href:
        hasPhone && businessConfig.phoneHref
          ? `tel:${businessConfig.phoneHref}`
          : undefined,
    },
    {
      label: 'WhatsApp Number',
      value: businessConfig.whatsappDisplay,
      icon: WhatsAppIcon,
      configured: hasWhatsAppText,
      isWhatsApp: true,
    },
    {
      label: 'Email Address',
      value: businessConfig.email,
      icon: Mail,
      configured: hasEmail,
      href: hasEmail ? `mailto:${businessConfig.email}` : undefined,
    },
    {
      label: 'Complete Address',
      value: businessConfig.address,
      icon: MapPin,
      configured: hasAddress,
    },
    {
      label: 'Working Hours',
      value: businessConfig.workingHours,
      icon: Clock,
      configured: hasHours,
    },
  ];

  const generalWhatsAppMsg = buildGeneralMessage();
  const generalWhatsAppUrl = buildWhatsAppUrl(generalWhatsAppMsg);

  return (
    <section
      id="contact"
      className="border-t border-[#12355B]/8 bg-[#F8FBFD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#12355B]">Contact Us</p>
          <h2 className="text-balance mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#12355B]">
            Let&apos;s Make Laundry Easier
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#526475] sm:text-base">
            Have questions about our services or want to enquire about your
            laundry? Get in touch with {businessConfig.name} today.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Information Card */}
          <div className="flex flex-col rounded-2xl border border-[#12355B]/10 bg-white p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-[#12355B]">
              Contact Information
            </h3>
            <p className="mt-1.5 text-sm text-[#526475]">
              Reach out directly for laundry enquiries and service details.
            </p>

            <dl className="mt-7 flex-1 space-y-5">
              {infoRows.map(({ label, value, icon: Icon, configured, href, isWhatsApp }) => (
                <div key={label} className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isWhatsApp
                        ? 'bg-[#178A45]/10 text-[#178A45]'
                        : 'bg-[#EBF6FC] text-[#12355B]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-[#526475]">
                      {label}
                    </dt>
                    <dd
                      className={`mt-0.5 text-sm font-medium break-words ${
                        configured ? 'text-[#243342]' : 'text-[#526475]/80'
                      }`}
                    >
                      {href ? (
                        <a
                          href={href}
                          className="transition-colors hover:text-[#12355B] hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <a
              href={generalWhatsAppUrl}
              target={isWhatsAppConfigured ? '_blank' : undefined}
              rel={isWhatsAppConfigured ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!isWhatsAppConfigured) {
                  e.preventDefault();
                  onWhatsAppClick(generalWhatsAppMsg, 'Contact via WhatsApp');
                }
              }}
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#178A45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45]"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* WhatsApp Enquiry Form */}
          <div className="rounded-2xl border border-[#12355B]/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#12355B]">
              Send an Enquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#526475]">
              Fill in your details below and we will prepare a ready-to-send
              WhatsApp message for our team.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-[#243342]"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    autoComplete="name"
                    className={`mt-2 block min-h-[46px] w-full rounded-xl border bg-[#F8FBFD] px-4 py-2.5 text-sm text-[#243342] placeholder:text-[#526475]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-[#12355B]/15 focus:border-[#12355B] focus:ring-[#65BDE3]/30'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-[#243342]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="Your phone number"
                    autoComplete="tel"
                    className={`mt-2 block min-h-[46px] w-full rounded-xl border bg-[#F8FBFD] px-4 py-2.5 text-sm text-[#243342] placeholder:text-[#526475]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-[#12355B]/15 focus:border-[#12355B] focus:ring-[#65BDE3]/30'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-sm font-medium text-[#243342]"
                >
                  Service Required
                </label>
                <select
                  id="enquiry-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#12355B]/15 bg-[#F8FBFD] px-4 py-2.5 text-sm text-[#243342] transition-colors focus:border-[#12355B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#65BDE3]/30"
                >
                  {businessConfig.services.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-medium text-[#243342]"
                >
                  Message
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share garment details, quantity, or preferred timing..."
                  className="mt-2 block w-full resize-y rounded-xl border border-[#12355B]/15 bg-[#F8FBFD] px-4 py-3 text-sm text-[#243342] placeholder:text-[#526475]/60 transition-colors focus:border-[#12355B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#65BDE3]/30"
                />
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl bg-[#EFF9F6] px-4 py-3 text-sm text-[#12355B]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#178A45]"
                    aria-hidden="true"
                  />
                  <span>
                    Your enquiry message has been prepared for WhatsApp.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#178A45] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#127138] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178A45] sm:w-auto"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>

        {/* Responsive Google Maps Integration */}
        <GoogleMap />
      </div>
    </section>
  );
}
