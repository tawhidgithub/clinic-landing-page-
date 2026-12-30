import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { Doctor } from "@/features/doctors/types";
import { classNames } from "@/lib/class-names";
import { Curtains } from "./curtains";
import styles from "./doctor-slide.module.css";

type DoctorSlideProps = {
  doctor: Doctor;
  loadPhotoEarly: boolean;
};

const rooms = {
  physiotherapy: styles.blueRoom,
  dental: styles.lotusRoom,
};

// "active" and "hidden" are switched by SlideFrame, the parent.
// A hidden slide waits until it is covered before it moves back.
function getSlideIn(distance: number) {
  return {
    active: {
      x: 0,
      transition: { duration: 0.45, delay: 0.15, ease: "easeOut" as const },
    },
    hidden: {
      x: distance,
      transition: { duration: 0, delay: 0.3 },
    },
  };
}

const noMovement = {
  active: { x: 0, transition: { duration: 0 } },
  hidden: { x: 0, transition: { duration: 0 } },
};

export function DoctorSlide({ doctor, loadPhotoEarly }: DoctorSlideProps) {
  const reduceMotion = useReducedMotion();
  const photoMotion = reduceMotion ? noMovement : getSlideIn(110);
  const textMotion = reduceMotion ? noMovement : getSlideIn(-50);

  return (
    <div className={classNames(styles.room, rooms[doctor.department])}>
      <Curtains />
      <Container className={styles.layout}>
        <div className={styles.firstPart}>
          <motion.div
            variants={textMotion}
            className={classNames(styles.heading, "pt-6 max-lg:pr-12")}
          >
            <h2 className={styles.name}>{doctor.name}</h2>
            <p className="mt-3 text-xl font-medium lg:mt-4 lg:text-2xl">{doctor.role}</p>
          </motion.div>

          <motion.div variants={photoMotion} className={styles.photo}>
            <div className="absolute inset-x-0 top-4 bottom-0 lg:top-6">
              <Image
                src={doctor.photo.src}
                alt={doctor.name}
                fill
                loading={loadPhotoEarly ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>

        <div
          className={classNames(
            styles.panel,
            "max-lg:-mx-5 max-lg:px-5 max-lg:py-4 md:max-lg:-mx-10 md:max-lg:px-10",
          )}
        >
          <motion.div
            variants={textMotion}
            className={classNames(styles.actions, "flex gap-3 lg:pt-6 lg:pb-20")}
          >
            <ButtonLink
              href={`/book?doctor=${doctor.id}`}
              variant="light"
              className="max-sm:flex-1 max-sm:px-3"
            >
              Book this doctor
            </ButtonLink>
            <ButtonLink
              href="/doctors"
              variant="outlineLight"
              className="max-sm:flex-1 max-sm:px-3"
            >
              See all doctors
            </ButtonLink>
          </motion.div>

          <motion.ul
            variants={textMotion}
            className={classNames(styles.details, "space-y-1 max-lg:mt-5 lg:mt-5")}
          >
            {doctor.qualifications.map((qualification) => (
              <li key={qualification}>{qualification}</li>
            ))}
            {doctor.registration && (
              <li className="font-semibold">{doctor.registration}</li>
            )}
          </motion.ul>
        </div>
      </Container>
    </div>
  );
}
