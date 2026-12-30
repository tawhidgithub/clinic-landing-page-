import { classNames } from "@/lib/class-names";
import { painAreas } from "../data";
import type { BodyPoint } from "../lib/pose";

type PainAreaPickerProps = {
  selectedId: BodyPoint;
  onSelect: (id: BodyPoint) => void;
};

export function PainAreaPicker({ selectedId, onSelect }: PainAreaPickerProps) {
  return (
    <div role="group" aria-label="Where does it hurt?" className="flex flex-wrap gap-2.5">
      {painAreas.map((area) => {
        const isSelected = area.id === selectedId;

        return (
          <button
            key={area.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(area.id)}
            className={classNames(
              "min-h-12 rounded-full border-[1.5px] px-5 font-semibold transition-colors",
              isSelected
                ? "border-ink bg-ink text-white"
                : "border-ink/50 hover:border-ink hover:bg-white",
            )}
          >
            {area.label}
          </button>
        );
      })}
    </div>
  );
}
