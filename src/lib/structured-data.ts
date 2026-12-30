import { clinic } from "@/config/clinic";

// Tells Google the address, phone and hours of the clinic.
export function getClinicStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.name,
    url: clinic.siteUrl,
    telephone: clinic.phone.link.replace("tel:", ""),
    email: clinic.email,
    image: `${clinic.siteUrl}/images/clinic/team.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.street,
      addressLocality: `${clinic.address.area}, ${clinic.address.city}`,
      postalCode: clinic.address.postcode,
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.map.latitude,
      longitude: clinic.map.longitude,
    },
    openingHours: "Mo-Su 10:00-22:00",
    sameAs: clinic.social.map((account) => account.url),
  };
}
