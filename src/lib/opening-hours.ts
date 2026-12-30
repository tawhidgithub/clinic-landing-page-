import { clinic } from "@/config/clinic";

function getDhakaHour(date: Date) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    hourCycle: "h23",
  });

  return Number(formatter.format(date));
}

export function isClinicOpen(date: Date) {
  const hour = getDhakaHour(date);
  const { opensAt, closesAt } = clinic.hours;

  return hour >= opensAt && hour < closesAt;
}
