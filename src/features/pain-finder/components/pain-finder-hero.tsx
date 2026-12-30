"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { classNames } from "@/lib/class-names";
import { OpenStatus } from "@/features/location/components/open-status";
import { painAreas } from "../data";
import type { BodyPoint } from "../lib/pose";
import { PainAnswer } from "./pain-answer";
import { PainAreaPicker } from "./pain-area-picker";
import styles from "./pain-finder-hero.module.css";
import { PostureFigure } from "./posture-figure";

export function PainFinderHero() {
  const [selectedId, setSelectedId] = useState<BodyPoint>("back");
  const selectedArea = painAreas.find((area) => area.id === selectedId) ?? painAreas[0];

  return (
    <section className="overflow-hidden bg-curtain-light pt-20">
      <Container className={classNames(styles.layout, "py-8 lg:min-h-[calc(100svh-5rem-var(--hero-controls,0rem))]")}>
        <div className={styles.intro}>
          <h1 className="display-1">
            Where does it hurt?
            <span lang="bn" className="display-2 mt-4 block text-leaf">
              কোথায় ব্যথা?
            </span>
          </h1>
          <p className="mt-5 max-w-md text-xl max-lg:text-lg">
            Physiotherapists and dentists under one roof in Gulshan 2. Pick a
            spot to see who can help.
          </p>
        </div>

        <div className={styles.picker}>
          <PainAreaPicker selectedId={selectedId} onSelect={setSelectedId} />
          <OpenStatus className="mt-7" />
        </div>

        <div className={styles.figure}>
          <PostureFigure selectedId={selectedId} />
        </div>

        <div className={styles.answer}>
          <PainAnswer area={selectedArea} />
        </div>
      </Container>
    </section>
  );
}
