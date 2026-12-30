"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/config/clinic";
import { classNames } from "@/lib/class-names";
import { isClinicOpen } from "@/lib/opening-hours";

type OpenStatusProps = {
  className?: string;
};

const ONE_MINUTE = 60_000;

export function OpenStatus({ className }: OpenStatusProps) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    function updateStatus() {
      setIsOpen(isClinicOpen(new Date()));
    }

    updateStatus();
    const timer = window.setInterval(updateStatus, ONE_MINUTE);

    return () => window.clearInterval(timer);
  }, []);

  // The time is only known in the browser, so show plain hours until then.
  let message = clinic.hours.display;

  if (isOpen === true) {
    message = "Open now, until 10 PM";
  }

  if (isOpen === false) {
    message = "Closed now, opens at 10 AM";
  }

  return (
    <p className={classNames("flex items-center gap-2.5 font-medium", className)}>
      <span
        aria-hidden
        className={classNames(
          "size-3 rounded-full",
          isOpen === false ? "bg-lotus-deep" : "bg-leaf",
        )}
      />
      {message}
    </p>
  );
}
