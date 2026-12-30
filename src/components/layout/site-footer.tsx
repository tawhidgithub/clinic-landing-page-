import Link from "next/link";
import { Container } from "@/components/ui/container";
import { clinic } from "@/config/clinic";
import { footerNavigation } from "@/config/navigation";
import { Logo } from "./logo";

const linkClasses = "inline-block py-1.5 underline-offset-4 hover:underline";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-turf pt-16 pb-28 text-white lg:pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo color="white" />
            <address className="mt-7 not-italic">
              {clinic.address.street}, {clinic.address.area}
              <br />
              {clinic.address.city} {clinic.address.postcode}
            </address>
            <p className="mt-2">{clinic.hours.display}</p>
            <a href={clinic.phone.link} className="display-3 mt-5 block hover:underline">
              {clinic.phone.display}
            </a>
            <a href={`mailto:${clinic.email}`} className={linkClasses}>
              {clinic.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <ul>
              {footerNavigation.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul aria-label="Social media">
            {clinic.social.map((account) => (
              <li key={account.name}>
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  {account.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-14 border-t border-white/20 pt-6 text-base text-white/80">
          © {year} {clinic.name}
        </p>
      </Container>
    </footer>
  );
}
