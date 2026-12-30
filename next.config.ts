import type { NextConfig } from "next";

// Old WordPress addresses. Google already knows these pages,
// so each one is sent to its new page to keep the search ranking.
const oldAddresses = [
  { from: "/best-physiotherapy-center-in-dhaka", to: "/physiotherapy" },
  {
    from: "/best-physiotherapy-in-dhaka-top-clinics-recovery-care/:path*",
    to: "/physiotherapy",
  },
  { from: "/best-dental-care-in-gulshan", to: "/dental" },
  {
    from: "/dental-care/pain-free-dental-care-for-children",
    to: "/treatments/childrens-dentistry",
  },
  { from: "/dental-care/:path*", to: "/dental" },
  { from: "/about-us", to: "/clinic" },
  { from: "/gallery", to: "/clinic" },
  { from: "/contact-us", to: "/contact" },
  { from: "/appointment", to: "/book" },
  { from: "/faqs", to: "/faq" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return oldAddresses.map((address) => ({
      source: address.from,
      destination: address.to,
      permanent: true,
    }));
  },
};

export default nextConfig;
