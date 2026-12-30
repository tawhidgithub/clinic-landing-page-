// Joins class names and skips the empty ones.
export function classNames(...values: (string | false | undefined)[]) {
  return values.filter(Boolean).join(" ");
}
