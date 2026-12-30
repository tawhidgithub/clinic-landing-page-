type Choice = {
  value: string;
  label: string;
};

type ChoiceGroupProps = {
  name: string;
  label: string;
  choices: Choice[];
  value: string;
  onChange: (value: string) => void;
};

const choiceClasses = [
  "flex min-h-13 cursor-pointer items-center justify-center rounded-[0.6rem]",
  "border-[1.5px] border-[#8fa79a] px-3 text-center font-medium transition-colors",
  "peer-checked:border-leaf peer-checked:bg-leaf peer-checked:text-white",
  "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2",
  "peer-focus-visible:outline-curtain-deep",
].join(" ");

export function ChoiceGroup({ name, label, choices, value, onChange }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-semibold">{label}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-2.5">
        {choices.map((choice) => (
          <label key={choice.value} className="relative">
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={choice.value === value}
              onChange={() => onChange(choice.value)}
              className="peer sr-only"
            />
            <span className={choiceClasses}>{choice.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
