import type { Doctor } from "./types";

export const doctors: Doctor[] = [
  {
    id: "mosharraf-hossain",
    name: "Dr. Md Mosharraf Hossain Khandaker",
    role: "Dentist",
    department: "dental",
    qualifications: [
      "BDS, MS, MPH, NST Fellow",
      "PhD (USA), FICD (USA)",
      "Line Director, Medical Education & Health Manpower Development, DGME",
    ],
    registration: "BMDC Reg. No. 651",
    photo: {
      src: "/images/doctors/mosharraf-hossain.webp",
      width: 652,
      height: 912,
    },
  },
  {
    id: "rubel-ahmed-faruk",
    name: "Physio (Dr.) Rubel Ahmed Faruk",
    role: "Consultant physiotherapist",
    department: "physiotherapy",
    qualifications: [
      "BSPT (Medicine Faculty, DU)",
      "PGD (Sports Biomechanics, NU)",
      "MSS (SLP, DU)",
    ],
    photo: {
      src: "/images/doctors/rubel-ahmed-faruk.webp",
      width: 499,
      height: 900,
    },
  },
  {
    id: "farjana-nasrin",
    name: "Dr. Farjana Nasrin",
    role: "Dentist",
    department: "dental",
    qualifications: [
      "BDS (ShSMC), PGT (OMS), FCPS (P-II)",
      "Conservative Dentistry & Endodontics",
      "Bangabandhu Sheikh Mujib Medical University",
    ],
    registration: "BMDC Reg. No. 7853",
    photo: {
      src: "/images/doctors/farjana-nasrin.webp",
      width: 551,
      height: 923,
    },
  },
  {
    id: "ariful-islam-shobuj",
    name: "Dr. Md Ariful Islam Shobuj",
    role: "Dentist",
    department: "dental",
    qualifications: [
      "BDS (ShSMC)",
      "PGT (Oral & Maxillofacial Surgery)",
      "Shaheed Suhrawardy Medical College & Hospital",
    ],
    registration: "BMDC Reg. No. 7852",
    photo: {
      src: "/images/doctors/ariful-islam-shobuj.webp",
      width: 542,
      height: 910,
    },
  },
  {
    id: "nahid-bin-mahmud",
    name: "Nahid bin Mahmud",
    role: "Clinical physiotherapist",
    department: "physiotherapy",
    qualifications: ["BSPT (Gonosasthaya)", "PGT (BIRDEM)"],
    photo: {
      src: "/images/doctors/nahid-bin-mahmud.webp",
      width: 519,
      height: 918,
    },
  },
];
