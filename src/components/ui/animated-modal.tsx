"use client";

/**
 * Animated Modal — dialog primitive.
 *
 * Source: Aceternity UI "Animated Modal" (https://ui.aceternity.com/components/animated-modal),
 * used under the Aceternity licence (see docs/UI_RESOURCES.md).
 *
 * Adaptations for CampusFlow:
 * - Accessibility: role="dialog", aria-modal, aria-labelledby via <ModalTitle>, Escape closes,
 *   focus moves into the dialog on open and returns to the trigger on close,
 *   the close control is a labelled <button>.
 * - Motion: the 3D "rotateX" entrance is replaced by a short scale/fade, and all motion is
 *   disabled when the user prefers reduced motion.
 * - Scroll lock restores the previous body overflow value instead of forcing "auto".
 * - Heroicons XMarkIcon replaces the inline Tabler SVG; colours use project tokens.
 * - useOutsideClick moved to src/hooks and typed for React 19.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { useOutsideClick } from "@/hooks/use-outside-click";

type ModalContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within <Modal>");
  return ctx;
}

export function Modal({
  children,
  open: openProp,
  onOpenChange,
}: {
  children: ReactNode;
  /** Controlled open state (optional). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const value = useMemo(
    () => ({ open, setOpen, titleId, triggerRef }),
    [open, setOpen, titleId],
  );
  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function ModalTrigger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { setOpen, open, triggerRef } = useModal();
  return (
    <button
      ref={triggerRef}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      className={cn(
        "rounded-md px-4 py-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        className,
      )}
      onClick={() => setOpen(true)}
    >
      {children}
    </button>
  );
}

export function ModalBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { open, setOpen, titleId, triggerRef } = useModal();
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const close = useCallback(() => setOpen(false), [setOpen]);

  useOutsideClick(panelRef, close, open);

  // Scroll lock, Escape to close, and focus management.
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open, close, triggerRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.2, 0, 0, 1] }}
            className={cn(
              "relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-surface text-foreground shadow-xl outline-none",
              className,
            )}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close dialog"
              className="absolute top-3 right-3 rounded-md p-1.5 text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus"
            >
              <XMarkIcon className="size-5" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Accessible dialog title. Every ModalBody should contain exactly one. */
export function ModalTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { titleId } = useModal();
  return (
    <h2 id={titleId} className={cn("font-display text-xl font-semibold", className)}>
      {children}
    </h2>
  );
}

export function ModalContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-1 flex-col gap-4 overflow-y-auto p-6 md:p-8", className)}>
      {children}
    </div>
  );
}

export function ModalFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex justify-end gap-2 border-t border-border bg-surface-muted p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
