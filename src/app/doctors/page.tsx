import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { BookingSection } from "@/features/booking/components/booking-section";
import { DoctorLineup } from "@/features/doctors/components/doctor-lineup";

export const metadata: Metadata = {
  title: "Our doctors",
  description: "Meet the dentists and physiotherapists at Chowa in Gulshan 2, Dhaka.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHeader
        title="Meet who will treat you"
        text="Tap a doctor to see their qualifications and registration, then book with them directly."
      />
      <DoctorLineup />
      <BookingSection />
    </>
  );
}
