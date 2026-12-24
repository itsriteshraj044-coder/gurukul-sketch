import { site } from '../config/site';

/**
 * Builds a wa.me link. With no number configured, WhatsApp opens its
 * contact picker with the message pre-filled instead of a dead link.
 */
export function whatsappLink(message = ''): string {
  const number = site.contact.whatsappNumber.replace(/\D/g, '');
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return number ? `https://wa.me/${number}${text}` : `https://wa.me/${text}`;
}

export const defaultWhatsappMessage =
  'Hello Sarvashiva! I would like to know more about your paintings and custom artwork.';

export const vastuWhatsappMessage =
  'Namaste Sarvashiva! I would like to book a Vastu consultation for my home / office. Please share the details.';

/** Pre-filled message asking which painting suits a given Vastu direction. */
export const vastuPaintingMessage = (direction: string) =>
  `Namaste Sarvashiva! I am looking for a Vastu-friendly painting for the ${direction} wall of my space. Please suggest some options.`;
