import type { Department } from "./types";

type DepartmentDetails = {
  id: Department;
  name: string;
  href: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export const departments: DepartmentDetails[] = [
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    href: "/physiotherapy",
    summary:
      "For pain, injury and getting your movement back after surgery or a stroke.",
    image: "/images/clinic/electrotherapy-bed.webp",
    imageAlt: "Blue treatment bed beside an electrotherapy machine at Chowa",
  },
  {
    id: "dental",
    name: "Dental care",
    href: "/dental",
    summary:
      "From a routine cleaning to root canals, implants and children's teeth.",
    image: "/images/clinic/dental-team.webp",
    imageAlt: "Four members of the Chowa dental team at reception",
  },
];
