import Link from "next/link";
import { Container } from "@/components/ui/container";
import { classNames } from "@/lib/class-names";
import { getTreatmentsByDepartment } from "../data";
import type { Treatment } from "../types";

type RelatedTreatmentsProps = {
  treatment: Treatment;
};

const tones = {
  physiotherapy: "bg-curtain",
  dental: "bg-lotus",
};

export function RelatedTreatments({ treatment }: RelatedTreatmentsProps) {
  const others = getTreatmentsByDepartment(treatment.department).filter((item) => {
    return item.slug !== treatment.slug;
  });

  return (
    <section className={classNames("py-16 md:py-20", tones[treatment.department])}>
      <Container>
        <h2 className="display-3">Other treatments</h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/treatments/${item.slug}`}
                className="inline-flex min-h-12 items-center rounded-full bg-white px-5 font-medium transition-colors hover:bg-ink hover:text-white"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
