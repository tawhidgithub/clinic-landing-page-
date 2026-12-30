import type { Department } from "@/features/departments/types";
import { dentalTreatments } from "./dental-treatments";
import { physiotherapyTreatments } from "./physiotherapy-treatments";

export const treatments = [...physiotherapyTreatments, ...dentalTreatments];

export function getTreatment(slug: string) {
  return treatments.find((treatment) => treatment.slug === slug);
}

export function getTreatmentsByDepartment(department: Department) {
  return treatments.filter((treatment) => treatment.department === department);
}
