import { WHATSAPP_NUMBER } from "@/data/contact";

export function makeWhatsAppMessageUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
