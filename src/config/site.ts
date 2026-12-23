/**
 * Central business configuration.
 * Empty optional values (email, responseNote, social links) are hidden on the site.
 * See README › "Contact details".
 */
export const site = {
  name: 'Sarvashiva',
  /** Domain shown in the logo. */
  domain: 'sarvashiva.com',
  shortDescription: 'Hand-painted art, portraits and paintings, made to order.',
  /** Production URL without trailing slash. Read from VITE_SITE_URL. */
  url: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, ''),

  contact: {
    /** WhatsApp number in international format, digits only. */
    whatsappNumber: '919311883051',
    /** Phone number as it should be displayed. */
    phoneDisplay: '+91 93118 83051',
    /** Phone number for tel: links. Leave empty to hide the call link. */
    phoneHref: '+919311883051',
    /** Enquiry email address. Leave empty to hide every email link. */
    email: '',
    /** Studio / postal address. */
    address: '1315/3, Rajiv Nagar East, Gurgaon, Haryana 122001',
    /** When you usually reply. Leave empty to hide. */
    responseNote: '',
  },

  /** Full profile URLs. Empty entries are hidden automatically. */
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    pinterest: '',
  },

  /** Set to false once the testimonials in src/data/testimonials.ts are real customer words. */
  testimonialsAreSamples: true,
} as const;

/** Settings still missing: logged in development so they are not forgotten. */
export function unconfiguredFields(): string[] {
  const missing: string[] = [];
  if (!site.contact.whatsappNumber) missing.push('contact.whatsappNumber');
  if (!site.contact.email) missing.push('contact.email (optional)');
  if (!site.url) missing.push('VITE_SITE_URL');
  return missing;
}
