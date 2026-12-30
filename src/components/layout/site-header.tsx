import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DesktopNavigation } from "./desktop-navigation";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-white">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo />
        <DesktopNavigation />
        <ButtonLink href="/book" className="max-lg:hidden">
          Book a visit
        </ButtonLink>
        <MobileMenu />
      </Container>
    </header>
  );
}
