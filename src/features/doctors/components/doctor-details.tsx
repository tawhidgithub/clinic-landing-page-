import { AnimatePresence, motion } from "motion/react";
import { ButtonLink } from "@/components/ui/button-link";
import type { Doctor } from "../types";

type DoctorDetailsProps = {
  doctor: Doctor;
};

export function DoctorDetails({ doctor }: DoctorDetailsProps) {
  return (
    <div aria-live="polite" className="min-h-72 bg-white py-9 md:min-h-56">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={doctor.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="grid gap-6 md:grid-cols-[1.2fr_1.2fr_auto] md:gap-10"
        >
          <div>
            <h3 className="display-3">{doctor.name}</h3>
            <p className="mt-2 text-xl text-ink-soft">{doctor.role}</p>
          </div>
          <ul className="space-y-1">
            {doctor.qualifications.map((qualification) => (
              <li key={qualification}>{qualification}</li>
            ))}
            {doctor.registration && (
              <li className="font-semibold">{doctor.registration}</li>
            )}
          </ul>
          <div>
            <ButtonLink href={`/book?doctor=${doctor.id}`}>Book this doctor</ButtonLink>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
