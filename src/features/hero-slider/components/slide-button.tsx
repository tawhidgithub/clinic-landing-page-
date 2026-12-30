import { PersonStanding } from "lucide-react";
import Image from "next/image";
import type { Doctor } from "@/features/doctors/types";
import { classNames } from "@/lib/class-names";
import { ProgressRing } from "./progress-ring";

type SlideButtonProps = {
  label: string;
  // The pain finder slide has no doctor, so it shows an icon.
  doctor?: Doctor;
  isActive: boolean;
  // True while auto-play is counting down to the next slide.
  showProgress: boolean;
  onSelect: () => void;
};

// A dot on phones and tablets, a small round face on desktop.
export function SlideButton({
  label,
  doctor,
  isActive,
  showProgress,
  onSelect,
}: SlideButtonProps) {
  const hasRing = isActive && showProgress;

  return (
    <button
      type="button"
      aria-label={label}
      aria-current={isActive ? "true" : undefined}
      onClick={onSelect}
      className="relative grid size-11 shrink-0 place-items-center rounded-full"
    >
      <span
        className={classNames(
          "h-3 rounded-full border-2 border-ink transition-all lg:hidden",
          isActive ? "w-7 bg-ink" : "w-3",
        )}
      />
      <span
        className={classNames(
          "relative size-9 place-items-center overflow-hidden rounded-full bg-curtain-light",
          "transition-shadow max-lg:hidden lg:grid",
          isActive ? "ring-3 ring-ink/15" : "ring-1 ring-ink/30",
        )}
      >
        {doctor ? (
          <Image
            src={doctor.photo.src}
            alt=""
            width={80}
            height={Math.round((80 * doctor.photo.height) / doctor.photo.width)}
            className="absolute top-0.5 left-1/2 w-18 max-w-none -translate-x-1/2"
          />
        ) : (
          <PersonStanding size={24} aria-hidden />
        )}
      </span>
      {isActive && (
        <span className="absolute inset-0 max-lg:hidden">
          {hasRing ? (
            <ProgressRing />
          ) : (
            <span className="absolute inset-0 rounded-full border-3 border-lotus-deep" />
          )}
        </span>
      )}
    </button>
  );
}
