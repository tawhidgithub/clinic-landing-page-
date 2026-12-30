"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/ui/container";

export function TeamStory() {
  const imageArea = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: imageArea,
    offset: ["start end", "center center"],
  });

  // The photo opens to full width as the reader scrolls to it.
  const openingClip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(8% 24% 8% 24%)", "inset(0% 0% 0% 0%)"],
  );

  return (
    <section className="pt-20 md:pt-28">
      <Container className="grid gap-6 pb-12 md:pb-16 lg:grid-cols-2 lg:gap-16">
        <h2 className="display-2">One team for your body and your smile</h2>
        <p className="max-w-xl self-end text-xl">
          At Chowa, your recovery is planned, not rushed. We examine you first,
          agree a plan you understand, and check your progress at every visit.
        </p>
      </Container>

      <motion.div
        ref={imageArea}
        style={{ clipPath: reduceMotion ? "none" : openingClip }}
        className="relative h-[60vw] max-h-[46rem] min-h-80 w-full"
      >
        <Image
          src="/images/clinic/team.webp"
          alt="The Chowa team in white coats in front of the green reception wall"
          fill
          sizes="100vw"
          className="object-cover object-[50%_30%]"
        />
      </motion.div>
    </section>
  );
}
