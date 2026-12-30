import { CalendarPlus, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { clinic } from "@/config/clinic";
import { createWhatsAppLink } from "@/lib/whatsapp";

const itemClasses = "flex flex-col items-center justify-center gap-1 text-base font-semibold";

export function MobileActionBar() {
  const whatsAppLink = createWhatsAppLink("Hello Chowa, I have a question.");

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid h-17 grid-cols-3">
        <a href={clinic.phone.link} className={itemClasses}>
          <Phone size={20} aria-hidden />
          Call
        </a>
        <a
          href={whatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className={itemClasses}
        >
          <MessageCircle size={20} aria-hidden />
          WhatsApp
        </a>
        <Link href="/book" className={`${itemClasses} bg-leaf text-white`}>
          <CalendarPlus size={20} aria-hidden />
          Book
        </Link>
      </div>
    </div>
  );
}
