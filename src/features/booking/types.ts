import type { Department } from "@/features/departments/types";

export type BookingValues = {
  name: string;
  phone: string;
  department: Department;
  treatment: string;
  doctor: string;
  timeOfDay: string;
  note: string;
};

export type BookingErrors = {
  name?: string;
  phone?: string;
};
