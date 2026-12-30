import { Check } from "lucide-react";
import { motion } from "motion/react";
import { clinic } from "@/config/clinic";

type BookingSuccessProps = {
  whatsAppLink: string;
  onEdit: () => void;
};

export function BookingSuccess({ whatsAppLink, onEdit }: BookingSuccessProps) {
  return (
    <div role="status" className="py-6">
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
        className="grid size-18 place-items-center rounded-full bg-leaf text-white"
      >
        <Check size={38} strokeWidth={3} aria-hidden />
      </motion.span>
      <h3 className="display-3 mt-6">Now press send in WhatsApp</h3>
      <p className="mt-3">
        Your request is written and ready. The front desk sees it once you send
        it, then replies to confirm your time.
      </p>
      <p className="mt-4">
        WhatsApp did not open?{" "}
        <a
          href={whatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-4"
        >
          Open it again
        </a>{" "}
        or call{" "}
        <a href={clinic.phone.link} className="font-semibold underline underline-offset-4">
          {clinic.phone.display}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={onEdit}
        className="mt-6 min-h-11 font-semibold text-leaf underline underline-offset-4"
      >
        Change my request
      </button>
    </div>
  );
}
