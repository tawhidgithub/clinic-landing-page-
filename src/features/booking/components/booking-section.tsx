import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { clinic } from "@/config/clinic";
import { BookingForm } from "./booking-form";

export function BookingSection() {
  return (
    <section id="book" className="curtain py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 className="display-2">Book your visit</h2>
          <p className="mt-6 max-w-md text-xl">
            Fill this in and we will write the WhatsApp message for you. Prefer
            to talk? Call the front desk.
          </p>
          <ButtonLink href={clinic.phone.link} variant="light" className="mt-7">
            <Phone size={20} aria-hidden />
            {clinic.phone.display}
          </ButtonLink>
        </div>
        <div className="bg-white p-6 md:p-10">
          <BookingForm />
        </div>
      </Container>
    </section>
  );
}
