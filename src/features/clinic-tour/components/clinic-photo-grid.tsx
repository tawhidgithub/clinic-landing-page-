import { Container } from "@/components/ui/container";
import { clinicPhotos } from "../data";
import { ClinicPhoto } from "./clinic-photo";

export function ClinicPhotoGrid() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <h2 className="display-2">Treatment rooms and equipment</h2>
        <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {clinicPhotos.map((photo) => (
            <li key={photo.src}>
              <ClinicPhoto photo={photo} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
