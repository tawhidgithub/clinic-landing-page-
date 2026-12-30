import { motion } from "motion/react";
import Image from "next/image";
import { classNames } from "@/lib/class-names";
import type { Doctor } from "../types";

type DoctorFigureProps = {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: () => void;
};

export function DoctorFigure({ doctor, isSelected, onSelect }: DoctorFigureProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      aria-label={`Show details for ${doctor.name}`}
      className={classNames(
        "relative h-full w-52 shrink-0 snap-center lg:-mx-5 lg:w-auto lg:flex-1",
        isSelected && "z-10",
      )}
    >
      <motion.div
        initial={false}
        animate={{ height: isSelected ? "100%" : "78%" }}
        transition={{ type: "spring", stiffness: 170, damping: 22 }}
        className="absolute inset-x-0 bottom-0"
      >
        <Image
          src={doctor.photo.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 26vw, 60vw"
          className="object-contain object-bottom"
        />
      </motion.div>
    </button>
  );
}
