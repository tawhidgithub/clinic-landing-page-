import type { Department } from "@/features/departments/types";

export type Treatment = {
  slug: string;
  name: string;
  department: Department;
  summary: string;
  helpsWith: string[];
  whatHappens: string;
};
