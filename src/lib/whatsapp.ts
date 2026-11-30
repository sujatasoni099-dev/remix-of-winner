export function makeWhatsAppMessageUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}