import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { clinic } from "@/config/clinic";
import { getClinicStructuredData } from "@/lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: {
    default: "Physiotherapy and dental clinic in Gulshan, Dhaka | Chowa",
    template: "%s | Chowa, Gulshan",
  },
  description: clinic.description,
  openGraph: {
    type: "website",
    siteName: clinic.name,
    images: ["/images/clinic/team.webp"],
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  const structuredData = JSON.stringify(getClinicStructuredData());

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#content"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-ink px-5 py-3 text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      </body>
    </html>
  );
}
