export type NavigationLink = {
  label: string;
  href: string;
};

export const mainNavigation: NavigationLink[] = [
  { label: "Physiotherapy", href: "/physiotherapy" },
  { label: "Dental", href: "/dental" },
  { label: "Doctors", href: "/doctors" },
  { label: "The clinic", href: "/clinic" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation: NavigationLink[] = [
  ...mainNavigation,
  { label: "Questions", href: "/faq" },
  { label: "Book a visit", href: "/book" },
];
