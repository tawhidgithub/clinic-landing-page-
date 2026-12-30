import { clinic } from "@/config/clinic";

// WhatsApp needs the number in plain digits: no plus sign, no dashes.
export function createWhatsAppLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${clinic.phone.whatsapp}?text=${text}`;
}
