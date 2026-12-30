import Image from "next/image";
import type { clinicPhotos } from "../data";

type ClinicPhotoProps = {
  photo: (typeof clinicPhotos)[number];
};

export function ClinicPhoto({ photo }: ClinicPhotoProps) {
  return (
    <figure>
      <div className="relative aspect-3/2 overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 768px) 42rem, 85vw"
          className="object-cover"
          draggable={false}
        />
      </div>
      <figcaption className="mt-3">{photo.caption}</figcaption>
    </figure>
  );
}
