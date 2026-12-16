/**
 * Contact helpers. There is no backend: quote buttons open the visitor's own WhatsApp
 * with the request already written. Pure — importable from any tree.
 */

/** wa.me chat link; `phone` is digits only with country code. */
export function whatsappUrl(phone: string, text?: string): string {
  return text ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/${phone}`;
}
