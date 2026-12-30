import { TeamStory } from "@/features/about/components/team-story";
import { BookingSection } from "@/features/booking/components/booking-section";
import { ClinicTourSection } from "@/features/clinic-tour/components/clinic-tour-section";
import { DepartmentsSection } from "@/features/departments/components/departments-section";
import { DoctorsSection } from "@/features/doctors/components/doctors-section";
import { FaqSection } from "@/features/faq/components/faq-section";
import { LocationSection } from "@/features/location/components/location-section";
import { HeroSlider } from "@/features/hero-slider/components/hero-slider";
import { VisitStepsSection } from "@/features/visit-steps/components/visit-steps-section";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <DepartmentsSection />
      <TeamStory />
      <DoctorsSection />
      <ClinicTourSection />
      <VisitStepsSection />
      <FaqSection />
      <BookingSection />
      <LocationSection />
    </>
  );
}
