import type { Doctor } from "@/features/doctors/types";
import { SlideButton } from "./slide-button";

type SliderNavigationProps = {
  doctors: Doctor[];
  activeIndex: number;
  showProgress: boolean;
  onSelect: (index: number) => void;
};

export function SliderNavigation({
  doctors,
  activeIndex,
  showProgress,
  onSelect,
}: SliderNavigationProps) {
  return (
    <div role="group" aria-label="Choose a slide" className="flex lg:gap-1.5">
      <SlideButton
        label="Show the pain finder"
        isActive={activeIndex === 0}
        showProgress={showProgress}
        onSelect={() => onSelect(0)}
      />
      {doctors.map((doctor, index) => {
        // Slide 0 is the pain finder, so the doctors start at 1.
        const slideIndex = index + 1;

        return (
          <SlideButton
            key={doctor.id}
            label={`Show ${doctor.name}`}
            doctor={doctor}
            isActive={activeIndex === slideIndex}
            showProgress={showProgress}
            onSelect={() => onSelect(slideIndex)}
          />
        );
      })}
    </div>
  );
}
