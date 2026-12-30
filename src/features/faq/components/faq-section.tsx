import { Container } from "@/components/ui/container";
import { FaqList } from "./faq-list";

type FaqSectionProps = {
  isPageTitle?: boolean;
};

export function FaqSection({ isPageTitle = false }: FaqSectionProps) {
  const Heading = isPageTitle ? "h1" : "h2";

  return (
    <section className="bg-lotus-light py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
        <Heading className="display-2">Questions patients ask</Heading>
        <FaqList />
      </Container>
    </section>
  );
}
