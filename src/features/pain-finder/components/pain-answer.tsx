import { ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { getTreatment } from "@/features/treatments/data";
import type { PainArea } from "../data";

type PainAnswerProps = {
  area: PainArea;
};

export function PainAnswer({ area }: PainAnswerProps) {
  const bookingLink = `/book?treatment=${area.treatmentSlugs[0]}`;

  return (
    <div aria-live="polite" className="bg-white p-6 md:p-7">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={area.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.22 }}
        >
          <h2 className="display-3">{area.label}</h2>
          <p className="mt-2">{area.answer}</p>

          <ul className="mt-4 border-t border-line">
            {area.treatmentSlugs.map((slug) => {
              const treatment = getTreatment(slug);

              if (!treatment) {
                return null;
              }

              return (
                <li key={slug} className="border-b border-line">
                  <Link
                    href={`/treatments/${slug}`}
                    className="flex items-center justify-between gap-3 py-3 font-medium hover:text-leaf"
                  >
                    {treatment.name}
                    <ChevronRight size={18} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </AnimatePresence>

      <ButtonLink href={bookingLink} className="mt-5 w-full">
        Book a visit
      </ButtonLink>
    </div>
  );
}
