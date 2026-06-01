import { BLOCKABLE_APPS } from "../constants";
import { ChipSelector } from "./ui";

export function AppBlockSelector({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (value: string[]) => void;
}) {
  return (
    <ChipSelector
      multi
      options={BLOCKABLE_APPS.map((app) => ({ value: app, label: app }))}
      selected={selected}
      onChange={(value) => onChange(Array.isArray(value) ? value : [value])}
    />
  );
}
