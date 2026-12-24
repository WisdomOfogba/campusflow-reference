"use client";

import { useState } from "react";
import { CheckIcon } from "@heroicons/react/16/solid";
import { cn } from "@/lib/utils";

/**
 * Circular completion checkbox: 20 px visual, 44 px hit area.
 * Checked = primary fill with a highlighter tick (DESIGN_GUIDELINES §8).
 *
 * When it becomes checked (from this control or elsewhere, e.g. the detail panel) it plays a
 * short press-and-pop with the tick revealed left to right. It never animates on first render,
 * so already-completed tasks don't animate when a page opens. Reduced motion makes it instant.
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
  // "Adjust state while rendering": start the animation when `checked` flips to true.
  const [prevChecked, setPrevChecked] = useState(checked);
  const [celebrate, setCelebrate] = useState(false);
  if (prevChecked !== checked) {
    setPrevChecked(checked);
    setCelebrate(checked);
  }

  return (
    <label className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        onAnimationEnd={() => setCelebrate(false)}
        className={cn(
          "peer size-5 cursor-pointer appearance-none rounded-full border-2 border-border-strong bg-surface transition-colors duration-150 checked:border-primary checked:bg-primary hover:border-foreground",
          celebrate && "animate-[cf-check-pop_360ms_var(--ease-out-quint)]",
        )}
      />
      <CheckIcon
        aria-hidden
        className={cn(
          "pointer-events-none absolute size-3.5 text-highlight opacity-0 transition-opacity peer-checked:opacity-100",
          celebrate && "animate-[cf-check-draw_260ms_ease-out_80ms_both]",
        )}
      />
      <span className="sr-only">{label}</span>
    </label>
  );
}
