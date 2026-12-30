import { doctors } from "@/features/doctors/data";
import { getTreatment } from "@/features/treatments/data";
import type { BookingValues } from "../types";

export function createBookingMessage(values: BookingValues) {
  const treatment = getTreatment(values.treatment);
  const doctor = doctors.find((item) => item.id === values.doctor);
  const department = values.department === "dental" ? "Dental care" : "Physiotherapy";

  const lines = [
    "Hello Chowa, I would like to book a visit.",
    "",
    `Name: ${values.name.trim()}`,
    `Mobile: ${values.phone.trim()}`,
    `Department: ${department}`,
    `Treatment: ${treatment?.name ?? "Not sure yet"}`,
  ];

  if (doctor) {
    lines.push(`Doctor: ${doctor.name}`);
  }

  lines.push(`Preferred time: ${values.timeOfDay}`);

  if (values.note.trim() !== "") {
    lines.push(`Note: ${values.note.trim()}`);
  }

  return lines.join("\n");
}
