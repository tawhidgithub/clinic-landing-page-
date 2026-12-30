import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { BookingSection } from "@/features/booking/components/booking-section";
import { TreatmentList } from "@/features/treatments/components/treatment-list";

export const metadata: Metadata = {
  title: "Physiotherapy in Gulshan",
  description:
    "Physiotherapy in Gulshan 2 for back pain, injuries, stroke and recovery after surgery.",
};

export default function PhysiotherapyPage() {
  return (
    <>
      <PageHeader
        title="Move without the pain"
        text="Physiotherapy in Gulshan 2 for back pain, injuries, stroke and recovery after surgery."
        tone="blue"
      >
        <ButtonLink href="/book">Book a visit</ButtonLink>
        <ButtonLink href="/doctors" variant="outline">
          Meet the doctors
        </ButtonLink>
      </PageHeader>
      <section aria-label="Treatments" className="py-16 md:py-24">
        <Container>
          <TreatmentList department="physiotherapy" />
        </Container>
      </section>
      <BookingSection />
    </>
  );
}
