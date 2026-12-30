import { Pause, Play } from "lucide-react";
import { classNames } from "@/lib/class-names";

type AutoplayButtonProps = {
  isPlaying: boolean;
  onToggle: () => void;
  className?: string;
};

export function AutoplayButton({ isPlaying, onToggle, className }: AutoplayButtonProps) {
  const Icon = isPlaying ? Pause : Play;
  const label = isPlaying ? "Pause automatic slides" : "Play automatic slides";

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onToggle}
      className={classNames(
        "grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-ink/50 bg-white",
        "transition-colors hover:border-ink",
        className,
      )}
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}
