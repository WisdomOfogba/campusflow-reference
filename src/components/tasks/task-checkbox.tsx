"use client";

import { CheckIcon } from "@heroicons/react/16/solid";

/**
 * Circular completion checkbox: 20 px visual, 44 px hit area.
 * Checked = primary fill with a highlighter tick (DESIGN_GUIDELINES §8).
 */
export function TaskCheckbox({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer size-5 cursor-pointer appearance-none rounded-full border-2 border-border-strong bg-surface transition-colors checked:border-primary checked:bg-primary hover:border-foreground"
      />
      <CheckIcon
        aria-hidden
        className="pointer-events-none absolute size-3.5 text-highlight opacity-0 transition-opacity peer-checked:opacity-100"
      />
      <span className="sr-only">{label}</span>
    </label>
  );
}
