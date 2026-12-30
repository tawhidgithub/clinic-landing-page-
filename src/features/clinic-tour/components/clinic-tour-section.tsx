"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { clinicPhotos } from "../data";
import { ClinicPhoto } from "./clinic-photo";

const buttonClasses = [
  "grid size-14 place-items-center rounded-full",
  "border-[1.5px] border-white/60 transition-colors hover:bg-white hover:text-turf",
].join(" ");

export function ClinicTourSection() {
  const track = useRef<HTMLUListElement>(null);

  function scrollPhotos(direction: 1 | -1) {
    const element = track.current;

    if (!element) {
      return;
    }

    element.scrollBy({
      left: direction * element.clientWidth * 0.6,
      behavior: "smooth",
    });
  }

  return (
    <section className="bg-turf py-20 text-white md:py-28">
      <Container className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          title="Look around before you come"
          text="Real photos of our treatment rooms and equipment in Gulshan."
        />
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous photos"
            onClick={() => scrollPhotos(-1)}
            className={buttonClasses}
          >
            <ArrowLeft aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next photos"
            onClick={() => scrollPhotos(1)}
            className={buttonClasses}
          >
            <ArrowRight aria-hidden />
          </button>
        </div>
      </Container>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Clinic photos"
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-color:#ffffff66_transparent] md:scroll-px-10 md:px-10"
      >
        {clinicPhotos.map((photo) => (
          <li key={photo.src} className="w-[85vw] shrink-0 snap-start md:w-[42rem]">
            <ClinicPhoto photo={photo} />
          </li>
        ))}
      </ul>
    </section>
  );
}
