"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { doctors } from "../data";
import { DoctorDetails } from "./doctor-details";
import { DoctorFigure } from "./doctor-figure";

export function DoctorLineup() {
  const [selectedId, setSelectedId] = useState(doctors[0].id);
  const selectedDoctor = doctors.find((doctor) => doctor.id === selectedId) ?? doctors[0];

  return (
    <div>
      <div className="curtain">
        <Container className="max-lg:px-0">
          <div className="flex h-[21rem] snap-x items-end overflow-x-auto pt-8 max-lg:px-5 md:h-[32rem] lg:overflow-visible lg:px-8">
            {doctors.map((doctor) => (
              <DoctorFigure
                key={doctor.id}
                doctor={doctor}
                isSelected={doctor.id === selectedId}
                onSelect={() => setSelectedId(doctor.id)}
              />
            ))}
          </div>
        </Container>
      </div>
      <Container>
        <DoctorDetails doctor={selectedDoctor} />
      </Container>
    </div>
  );
}
