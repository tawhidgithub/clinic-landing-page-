import { classNames } from "@/lib/class-names";

type SectionHeadingProps = {
  title: string;
  text?: string;
  className?: string;
};

export function SectionHeading({ title, text, className }: SectionHeadingProps) {
  return (
    <div className={classNames("max-w-3xl", className)}>
      <h2 className="display-2">{title}</h2>
      {text && <p className="mt-5 max-w-xl text-xl opacity-80">{text}</p>}
    </div>
  );
}
