/**
 * BentoGrid — layout primitive.
 *
 * Source: Aceternity UI "Bento Grid" (https://ui.aceternity.com/components/bento-grid),
 * used under the Aceternity licence (see docs/UI_RESOURCES.md).
 *
 * Adaptations for CampusFlow:
 * - Colours come from project tokens (bg-surface, border-border, text-*) instead of raw neutrals.
 * - Removed the @tabler/icons-react dependency; pass Heroicons through `icon`.
 * - Removed the default hover shift (decorative motion; add only where it communicates something).
 * - Title renders as a heading element chosen by the caller for correct document outline.
 * - Accepts native div props so items can be landmarks/list items when needed.
 */
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

type BentoGridItemProps = Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  title?: ReactNode;
  description?: ReactNode;
  header?: ReactNode;
  icon?: ReactNode;
  /** Heading element for the title. Defaults to h3. */
  titleAs?: ElementType;
};

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
  titleAs: Title = "h3",
  ...props
}: BentoGridItemProps) {
  return (
    <div
      className={cn(
        "row-span-1 flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-4",
        className,
      )}
      {...props}
    >
      {header}
      <div>
        {icon}
        {title ? (
          <Title className="mt-2 mb-1 font-semibold text-foreground">{title}</Title>
        ) : null}
        {description ? (
          <div className="text-sm text-muted-foreground">{description}</div>
        ) : null}
      </div>
    </div>
  );
}
