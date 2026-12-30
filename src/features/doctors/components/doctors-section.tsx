import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DoctorLineup } from "./doctor-lineup";

export function DoctorsSection() {
  return (
    <section className="pt-20 md:pt-28">
      <Container className="pb-12">
        <SectionHeading
          title="Meet who will treat you"
          text="Tap a doctor to see their qualifications and registration."
        />
      </Container>
      <DoctorLineup />
    </section>
  );
}
