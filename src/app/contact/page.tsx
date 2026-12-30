import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { LocationSection } from "@/features/location/components/location-section";

export const metadata: Metadata = {
  title: "Contact and directions",
  description: "Call, message or visit Chowa at House 7A, Road 41, Gulshan 2, Dhaka.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Talk to us"
        text="Call or message the front desk any day between 10 AM and 10 PM."
      />
      <LocationSection />
    </>
  );
}
