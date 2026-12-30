import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getTreatmentsByDepartment } from "@/features/treatments/data";
import { classNames } from "@/lib/class-names";
import type { departments } from "../data";

type DepartmentPanelProps = {
  department: (typeof departments)[number];
};

const tones = {
  physiotherapy: "bg-curtain",
  dental: "bg-lotus",
};

export function DepartmentPanel({ department }: DepartmentPanelProps) {
  const isFirst = department.id === "physiotherapy";
  const paddingClasses = classNames(
    "px-5 md:px-10",
    isFirst && "lg:pl-[calc(max(0px,(100vw-84rem)/2)+2.5rem)]",
  );
  const treatments = getTreatmentsByDepartment(department.id);

  return (
    <article
      className={classNames(
        "group flex flex-1 flex-col transition-[flex-grow] duration-500 ease-out",
        "lg:hover:flex-[1.35] lg:focus-within:flex-[1.35]",
        tones[department.id],
      )}
    >
      <Link href={department.href} className="block">
        <div className="relative h-64 overflow-hidden md:h-88">
          <Image
            src={department.image}
            alt={department.imageAlt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <div
          className={classNames(
            "flex items-start justify-between gap-4 pt-8",
            paddingClasses,
          )}
        >
          <h3 className="display-2">{department.name}</h3>
          <ArrowUpRight
            size={44}
            strokeWidth={1.75}
            aria-hidden
            className="shrink-0 transition-transform duration-300 group-hover:rotate-45"
          />
        </div>
      </Link>

      <div className={classNames("pt-4 pb-10", paddingClasses)}>
        <p className="max-w-md text-xl">{department.summary}</p>
        <ul className="mt-7 columns-1 gap-8 sm:columns-2">
          {treatments.map((treatment) => (
            <li key={treatment.slug} className="break-inside-avoid">
              <Link
                href={`/treatments/${treatment.slug}`}
                className="inline-block py-1.5 font-medium underline-offset-4 hover:underline"
              >
                {treatment.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
