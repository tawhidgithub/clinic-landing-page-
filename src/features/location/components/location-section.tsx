import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { clinic } from "@/config/clinic";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { OpenStatus } from "./open-status";

export function LocationSection() {
  const whatsAppLink = createWhatsAppLink("Hello Chowa, I have a question.");

  return (
    <section className="py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="display-2">Road 41, Gulshan 2</h2>
          <address className="mt-6 text-xl not-italic">
            {clinic.address.street}, {clinic.address.area}
            <br />
            {clinic.address.city} {clinic.address.postcode}
          </address>
          <OpenStatus className="mt-5" />

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={clinic.map.link}>
              <MapPin size={20} aria-hidden />
              Get directions
            </ButtonLink>
            <ButtonLink href={clinic.phone.link} variant="outline">
              <Phone size={20} aria-hidden />
              {clinic.phone.display}
            </ButtonLink>
            <ButtonLink href={whatsAppLink} variant="outline">
              <MessageCircle size={20} aria-hidden />
              WhatsApp
            </ButtonLink>
          </div>

          <a
            href={`mailto:${clinic.email}`}
            className="mt-7 inline-flex items-center gap-2.5 underline underline-offset-4"
          >
            <Mail size={20} aria-hidden />
            {clinic.email}
          </a>
        </div>

        <iframe
          title="Map showing Chowa in Gulshan 2"
          src={clinic.map.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full border-0 bg-curtain-light lg:h-full lg:min-h-[28rem]"
        />
      </Container>
    </section>
  );
}
