import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader } from "@/components/ui/page-header";

export default function NotFound() {
  return (
    <PageHeader
      title="Page not found"
      text="This page has moved or no longer exists. Start from the home page or book a visit."
    >
      <ButtonLink href="/">Go to the home page</ButtonLink>
      <ButtonLink href="/book" variant="outline">
        Book a visit
      </ButtonLink>
    </PageHeader>
  );
}
