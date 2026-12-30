import type { Department } from "@/features/departments/types";

export type Doctor = {
  id: string;
  name: string;
  role: string;
  department: Department;
  qualifications: string[];
  registration?: string;
  photo: {
    src: string;
    width: number;
    height: number;
  };
};
