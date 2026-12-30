"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { visitSteps } from "../data";

export function VisitStepsSection() {
  const list = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <section className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <h2 className="display-2 lg:sticky lg:top-32 lg:self-start">
          What happens when you visit
        </h2>

        <ol ref={list} className="relative">
          <span aria-hidden className="absolute top-6 bottom-6 left-6 w-1 -translate-x-1/2 bg-curtain" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
            className="absolute top-6 bottom-6 left-6 -ml-0.5 w-1 origin-top bg-leaf"
          />

          {visitSteps.map((step, index) => (
            <li key={step.title} className="relative flex gap-6 pb-12 last:bg-white last:pb-0 md:gap-9">
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-full bg-leaf text-xl font-bold text-white"
              >
                {index + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="display-3">{step.title}</h3>
                <p className="mt-2 max-w-lg text-xl">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
