import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { TeamStory } from "@/features/about/components/team-story";
import { ClinicPhotoGrid } from "@/features/clinic-tour/components/clinic-photo-grid";
import { LocationSection } from "@/features/location/components/location-section";

export const metadata: Metadata = {
  title: "The clinic",
  description: "See the treatment rooms, equipment and team at Chowa in Gulshan 2, Dhaka.",
};

export default function ClinicPage() {
  return (
    <>
      <PageHeader
        title="Inside Chowa"
        text="Physiotherapy rooms, an exercise area and dental care, together on Road 41."
      />
      <TeamStory />
      <ClinicPhotoGrid />
      <LocationSection />
    </>
  );
}
