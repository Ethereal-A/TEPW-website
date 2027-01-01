import { track } from '@vercel/analytics';

// Single source of truth for contact details used across the site.
export const PHONE_DISPLAY = '832-361-7856';
export const PHONE_HREF = 'tel:+18323617856';
export const EMAIL = 'txexpresspw@gmail.com';

/** Opens the visitor's texting app with the message filled in (iPhone + Android). */
export const smsHref = (body: string) =>
  `sms:+18323617856?&body=${encodeURIComponent(body)}`;

export const TEXT_HREF = smsHref("Hi! I'd like a quote for pressure washing.");

/** Counts a contact action. Never pass names, messages or other customer details. */
export const trackContact = (
  action: 'call' | 'text' | 'book' | 'quote-text' | 'quote-email',
  source: string,
) => track(action, { source });
