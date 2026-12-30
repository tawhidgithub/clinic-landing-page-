import type { Metadata } from "next";
import { FaqSection } from "@/features/faq/components/faq-section";
import { LocationSection } from "@/features/location/components/location-section";

export const metadata: Metadata = {
  title: "Questions",
  description: "Answers about physiotherapy sessions, dental check-ups and visiting Chowa.",
};

export default function FaqPage() {
  return (
    <div className="pt-20">
      <FaqSection isPageTitle />
      <LocationSection />
    </div>
  );
}
