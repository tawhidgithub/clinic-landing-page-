import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { footerNavigation } from "@/config/navigation";
import { treatments } from "@/features/treatments/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages = ["/", ...footerNavigation.map((link) => link.href)];
  const treatmentPages = treatments.map((treatment) => `/treatments/${treatment.slug}`);

  return [...mainPages, ...treatmentPages].map((path) => ({
    url: `${clinic.siteUrl}${path}`,
  }));
}
