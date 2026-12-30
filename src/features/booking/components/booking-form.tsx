"use client";

import { MessageCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import type { Department } from "@/features/departments/types";
import { doctors } from "@/features/doctors/data";
import { getTreatment, getTreatmentsByDepartment } from "@/features/treatments/data";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { createBookingMessage } from "../lib/create-booking-message";
import { validateBooking } from "../lib/validate-booking";
import type { BookingErrors, BookingValues } from "../types";
import { BookingSuccess } from "./booking-success";
import { ChoiceGroup } from "./choice-group";
import { FormField } from "./form-field";

const departmentChoices = [
  { value: "physiotherapy", label: "Physiotherapy" },
  { value: "dental", label: "Dental care" },
];

const timeChoices = [
  { value: "Morning", label: "Morning" },
  { value: "Afternoon", label: "Afternoon" },
  { value: "Evening", label: "Evening" },
];

type BookingFormProps = {
  initialTreatment?: string;
  initialDoctor?: string;
};

function getInitialValues(treatmentSlug: string, doctorId: string): BookingValues {
  const treatment = getTreatment(treatmentSlug);
  const doctor = doctors.find((item) => item.id === doctorId);
  const department = treatment?.department ?? doctor?.department ?? "physiotherapy";

  return {
    name: "",
    phone: "",
    department,
    treatment: treatment?.slug ?? "",
    doctor: doctor?.id ?? "",
    timeOfDay: "Evening",
    note: "",
  };
}

export function BookingForm({ initialTreatment = "", initialDoctor = "" }: BookingFormProps) {
  const [values, setValues] = useState(() => {
    return getInitialValues(initialTreatment, initialDoctor);
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [whatsAppLink, setWhatsAppLink] = useState("");

  const treatmentOptions = getTreatmentsByDepartment(values.department);
  const doctorOptions = doctors.filter((doctor) => doctor.department === values.department);

  function updateValue(field: keyof BookingValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function changeDepartment(department: string) {
    setValues((current) => ({
      ...current,
      department: department as Department,
      treatment: "",
      doctor: "",
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const foundErrors = validateBooking(values);
    setErrors(foundErrors);

    if (foundErrors.name) {
      document.getElementById("booking-name")?.focus();
      return;
    }

    if (foundErrors.phone) {
      document.getElementById("booking-phone")?.focus();
      return;
    }

    const message = createBookingMessage(values);
    const link = createWhatsAppLink(message);

    window.open(link, "_blank", "noopener,noreferrer");
    setWhatsAppLink(link);
  }

  if (whatsAppLink) {
    return (
      <BookingSuccess
        whatsAppLink={whatsAppLink}
        onEdit={() => setWhatsAppLink("")}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <ChoiceGroup
        name="department"
        label="Department"
        choices={departmentChoices}
        value={values.department}
        onChange={changeDepartment}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="booking-treatment" label="Treatment">
          <select
            id="booking-treatment"
            className="field"
            value={values.treatment}
            onChange={(event) => updateValue("treatment", event.target.value)}
          >
            <option value="">Not sure yet</option>
            {treatmentOptions.map((treatment) => (
              <option key={treatment.slug} value={treatment.slug}>
                {treatment.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="booking-doctor" label="Doctor">
          <select
            id="booking-doctor"
            className="field"
            value={values.doctor}
            onChange={(event) => updateValue("doctor", event.target.value)}
          >
            <option value="">Any available doctor</option>
            {doctorOptions.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="booking-name" label="Patient name" error={errors.name}>
          <input
            id="booking-name"
            className="field"
            autoComplete="name"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
            onChange={(event) => updateValue("name", event.target.value)}
          />
        </FormField>

        <FormField id="booking-phone" label="Mobile number" error={errors.phone}>
          <input
            id="booking-phone"
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
            onChange={(event) => updateValue("phone", event.target.value)}
          />
        </FormField>
      </div>

      <ChoiceGroup
        name="time"
        label="Best time for you"
        choices={timeChoices}
        value={values.timeOfDay}
        onChange={(value) => updateValue("timeOfDay", value)}
      />

      <FormField id="booking-note" label="Anything we should know? (optional)">
        <textarea
          id="booking-note"
          className="field"
          rows={3}
          value={values.note}
          onChange={(event) => updateValue("note", event.target.value)}
        />
      </FormField>

      <button
        type="submit"
        className="flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-leaf px-8 text-xl font-semibold text-white transition-colors hover:bg-leaf-dark"
      >
        <MessageCircle size={22} aria-hidden />
        Continue in WhatsApp
      </button>
    </form>
  );
}
