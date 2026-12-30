import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { BookingSection } from "@/features/booking/components/booking-section";
import { TreatmentList } from "@/features/treatments/components/treatment-list";

export const metadata: Metadata = {
  title: "Dental care in Gulshan",
  description:
    "Dental care in Gulshan 2 for the whole family, from a first cleaning to implants.",
};

export default function DentalPage() {
  return (
    <>
      <PageHeader
        title="Look after your smile"
        text="Dental care in Gulshan 2 for the whole family, from a first cleaning to implants."
        tone="pink"
      >
        <ButtonLink href="/book">Book a visit</ButtonLink>
        <ButtonLink href="/doctors" variant="outline">
          Meet the doctors
        </ButtonLink>
      </PageHeader>
      <section aria-label="Treatments" className="py-16 md:py-24">
        <Container>
          <TreatmentList department="dental" />
        </Container>
      </section>
      <BookingSection />
    </>
  );
}
