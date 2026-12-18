"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Modal dialog on the native <dialog> element: top layer, inert background,
 * focus containment and Escape-to-close come from the platform.
 * Used for the mobile task sheet, the task form and confirmations.
 * (The adapted Aceternity Animated Modal remains available; the native element
 * was preferred here because it provides focus containment without extra code.)
 */
export function Dialog({
  open,
  onClose,
  labelledBy,
  describedBy,
  variant = "center",
  dismissOnBackdrop = false,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  describedBy?: string;
  variant?: "center" | "sheet";
  dismissOnBackdrop?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // Sync React state with the native top layer (an external system).
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Close when the route is hidden by <Activity> (preserving-ui-state guide).
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClose={() => open && onClose()}
      onClick={(e) => {
        if (dismissOnBackdrop && e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "bg-surface-raised text-foreground backdrop:bg-overlay",
        "transition-[opacity,translate] duration-200 ease-[var(--ease-out-quint)] starting:open:translate-y-4 starting:open:opacity-0",
        variant === "sheet"
          ? "m-0 mt-auto h-[100dvh] max-h-none w-full max-w-none md:m-auto md:h-auto md:max-h-[85dvh] md:w-[min(560px,calc(100vw-2rem))] md:rounded-xl md:shadow-overlay"
          : "m-auto max-h-[90dvh] w-[min(480px,calc(100vw-2rem))] rounded-xl shadow-overlay",
        className,
      )}
    >
      {open ? children : null}
    </dialog>
  );
}
