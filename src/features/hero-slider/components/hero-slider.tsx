"use client";

import { motion, type PanInfo } from "motion/react";
import { type KeyboardEvent, type MouseEvent, useRef } from "react";
import { doctors } from "@/features/doctors/data";
import { PainFinderHero } from "@/features/pain-finder/components/pain-finder-hero";
import { classNames } from "@/lib/class-names";
import { useAutoplay } from "../lib/use-autoplay";
import { useSlider } from "../lib/use-slider";
import { AutoplayButton } from "./autoplay-button";
import { DoctorSlide } from "./doctor-slide";
import styles from "./hero-slider.module.css";
import { SlideFrame } from "./slide-frame";
import { SliderArrows } from "./slider-arrows";
import { SliderNavigation } from "./slider-navigation";

const SLIDE_COUNT = doctors.length + 1;
const SWIPE_DISTANCE = 50;

export function HeroSlider() {
  const sliderRef = useRef<HTMLElement>(null);
  const { activeIndex, goTo, goToNext, goToPrevious } = useSlider(SLIDE_COUNT);
  const autoplay = useAutoplay({ activeIndex, onNext: goToNext });

  function showNext() {
    autoplay.stop();
    goToNext();
  }

  function showPrevious() {
    autoplay.stop();
    goToPrevious();
  }

  function showSlide(index: number) {
    autoplay.stop();
    goTo(index);
  }

  function handlePainFinderClick(event: MouseEvent<HTMLElement>) {
    const target = event.target as Element;
    const usedControl = target.closest("button, a");

    if (usedControl) {
      autoplay.stop();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
    const isArrow = event.key === "ArrowLeft" || event.key === "ArrowRight";

    if (hasModifier || !isArrow) {
      return;
    }

    event.preventDefault();

    // The focused button may be on the slide that is about to hide.
    // Moving focus to the slider keeps the arrow keys working.
    const target = event.target as Element;
    const isInsideSlide = target.closest("[aria-roledescription='slide']");

    if (isInsideSlide) {
      sliderRef.current?.focus({ preventScroll: true });
    }

    if (event.key === "ArrowRight") {
      showNext();
    } else {
      showPrevious();
    }
  }

  function handlePanEnd(event: globalThis.PointerEvent, info: PanInfo) {
    const isTouch = event.pointerType === "touch";
    const { x, y } = info.offset;
    const isSideways = Math.abs(x) > Math.abs(y) * 1.5;
    const isLongEnough = Math.abs(x) > SWIPE_DISTANCE;

    if (!isTouch || !isSideways || !isLongEnough) {
      return;
    }

    if (x < 0) {
      showNext();
    } else {
      showPrevious();
    }
  }

  return (
    <motion.section
      ref={sliderRef}
      tabIndex={-1}
      aria-roledescription="carousel"
      aria-label="Pain finder and our doctors"
      onKeyDown={handleKeyDown}
      onPanEnd={handlePanEnd}
      {...autoplay.pauseHandlers}
      className="relative flow-root touch-pan-y touch-pinch-zoom focus-visible:-outline-offset-3"
    >
      <div
        aria-live={autoplay.isRunning ? "off" : "polite"}
        className="isolate grid grid-cols-1 overflow-hidden"
      >
        <SlideFrame
          label={`1 of ${SLIDE_COUNT}`}
          isActive={activeIndex === 0}
          className={classNames("bg-curtain-light", styles.painFinderSlide)}
        >
          <div onClickCapture={handlePainFinderClick}>
            <PainFinderHero />
          </div>
        </SlideFrame>

        {doctors.map((doctor, index) => (
          <SlideFrame
            key={doctor.id}
            label={`${index + 2} of ${SLIDE_COUNT}`}
            isActive={activeIndex === index + 1}
          >
            <DoctorSlide doctor={doctor} loadPhotoEarly={index === 0} />
          </SlideFrame>
        ))}
      </div>

      <div className={styles.controls}>
        <AutoplayButton
          isPlaying={autoplay.isPlaying}
          onToggle={autoplay.toggle}
          className={styles.pauseButton}
        />
        <div className={styles.slideButtons}>
          <SliderArrows onPrevious={showPrevious} onNext={showNext}>
            <SliderNavigation
              doctors={doctors}
              activeIndex={activeIndex}
              showProgress={autoplay.isRunning}
              onSelect={showSlide}
            />
          </SliderArrows>
        </div>
      </div>
    </motion.section>
  );
}
