import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Department } from "@/features/departments/types";
import { classNames } from "@/lib/class-names";
import { getTreatmentsByDepartment } from "../data";

type TreatmentListProps = {
  department: Department;
};

const hoverTones = {
  physiotherapy: "hover:bg-curtain-light",
  dental: "hover:bg-lotus-light",
};

export function TreatmentList({ department }: TreatmentListProps) {
  const treatments = getTreatmentsByDepartment(department);

  return (
    <ul className="border-t border-ink/25">
      {treatments.map((treatment) => (
        <li key={treatment.slug} className="border-b border-ink/25">
          <Link
            href={`/treatments/${treatment.slug}`}
            className={classNames(
              "grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 transition-[background-color,padding] duration-300 md:grid-cols-[1fr_1.1fr_auto] md:hover:px-6",
              hoverTones[department],
            )}
          >
            <h2 className="display-3">{treatment.name}</h2>
            <p className="max-md:row-start-2">{treatment.summary}</p>
            <ChevronRight aria-hidden className="max-md:row-span-2" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
