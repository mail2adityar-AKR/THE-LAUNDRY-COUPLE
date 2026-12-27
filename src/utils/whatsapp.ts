import { businessConfig } from '../config/businessConfig';

export interface EnquiryDetails {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function getSanitizedWhatsAppNumber(): string {
  return businessConfig.whatsappNumber.replace(/[^\d]/g, '');
}

export function hasConfiguredWhatsApp(): boolean {
  return getSanitizedWhatsAppNumber().length >= 8;
}

export function buildGeneralMessage(serviceName?: string): string {
  if (serviceName) {
    return `Hello ${businessConfig.name}, I would like to enquire about your ${serviceName} service. Please share further details.`;
  }
  return `Hello ${businessConfig.name}, I would like to enquire about your laundry and dry-cleaning services. Please share further details.`;
}

export function buildEnquiryMessage(details: EnquiryDetails): string {
  return `Hello ${businessConfig.name}, I would like to enquire about your laundry services.

Name: ${details.name?.trim() || ''}
Phone: ${details.phone?.trim() || ''}
Service Required: ${details.service?.trim() || ''}
Message: ${details.message?.trim() || ''}

Please share further details.`;
}

export function buildWhatsAppUrl(message: string): string {
  const digits = getSanitizedWhatsAppNumber();
  const encoded = encodeURIComponent(message);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function isConfiguredValue(value: string, placeholder: string): boolean {
  return value.trim().length > 0 && value.trim() !== placeholder;
}
