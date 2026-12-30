import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Treatment } from "../types";

type TreatmentArticleProps = {
  treatment: Treatment;
};

export function TreatmentArticle({ treatment }: TreatmentArticleProps) {
  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="display-2">It can help with</h2>
          <ul className="mt-8 border-t border-ink/25">
            {treatment.helpsWith.map((item) => (
              <li
                key={item}
                className="flex items-center gap-4 border-b border-ink/25 py-4 text-xl font-medium"
              >
                <Check size={24} aria-hidden className="shrink-0 text-leaf" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display-2">What happens</h2>
          <p className="mt-8 max-w-xl text-xl md:text-2xl">{treatment.whatHappens}</p>
          <p className="mt-6 max-w-xl text-ink-soft">
            This page is general information. Your doctor will examine you
            before recommending any treatment.
          </p>
        </div>
      </Container>
    </section>
  );
}
