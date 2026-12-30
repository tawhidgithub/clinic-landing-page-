import type { BookingErrors, BookingValues } from "../types";

// Accepts 01XXXXXXXXX, with or without +88, spaces and dashes.
const bangladeshMobile = /^(\+?88)?01[3-9]\d{8}$/;

export function validateBooking(values: BookingValues) {
  const errors: BookingErrors = {};
  const phone = values.phone.replace(/[\s-]/g, "");

  if (values.name.trim() === "") {
    errors.name = "Enter the patient's name.";
  }

  if (!bangladeshMobile.test(phone)) {
    errors.phone = "Enter an 11-digit mobile number, like 01712345678.";
  }

  return errors;
}
