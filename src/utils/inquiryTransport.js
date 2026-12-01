import { CLUB_INFO } from '../data/clubData';

// NOTE: Any VITE_* env variable is bundled publicly into browser JS.
// Use only an unauthenticated HTTPS form collection URL here (never API secrets).
const RAW_WEBHOOK_URL = (import.meta.env?.VITE_INQUIRY_WEBHOOK_URL || '').trim();
const WEBHOOK_URL = /^https:\/\/.+/i.test(RAW_WEBHOOK_URL) ? RAW_WEBHOOK_URL : '';

export function hasInquiryWebhook() {
  return Boolean(WEBHOOK_URL);
}

export function buildWhatsappUrl(message) {
  return `https://wa.me/${CLUB_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject, body) {
  return `mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Dispatches an inquiry payload either to a configured webhook endpoint
 * (VITE_INQUIRY_WEBHOOK_URL) or prepares an explicit WhatsApp/Email message URL.
 */
export async function submitInquiry({ type, fields, whatsappMessage, emailSubject, emailBody }) {
  const whatsappUrl = buildWhatsappUrl(whatsappMessage);
  const mailtoUrl = buildMailtoUrl(emailSubject, emailBody);

  if (WEBHOOK_URL) {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ type, ...fields, submittedAt: new Date().toISOString() }),
    });
    if (!response.ok) {
      throw new Error(`Webhook responded with HTTP ${response.status}`);
    }
    return { mode: 'webhook', whatsappUrl, mailtoUrl };
  }

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  return { mode: 'whatsapp', whatsappUrl, mailtoUrl };
}
