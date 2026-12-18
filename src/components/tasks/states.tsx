import Image from "next/image";
import type { ReactNode } from "react";

/** Placeholder rows shown while client data initialises (same rhythm as real rows: no layout shift). */
export function TaskListSkeleton({ groups = 2, rows = 3 }: { groups?: number; rows?: number }) {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading tasks…</span>
      {Array.from({ length: groups }, (_, g) => (
        <div key={g} aria-hidden>
          <div className="mb-3 h-5 w-32 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
          <div className="divide-y divide-border rounded-lg border border-border bg-surface">
            {Array.from({ length: rows }, (_, r) => (
              <div key={r} className="flex items-center gap-3 px-4 py-4">
                <div className="size-5 shrink-0 rounded-full bg-surface-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/5 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
                  <div className="h-3 w-2/5 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Empty state: one sentence, one action, optional illustration. */
export function EmptyState({
  title,
  description,
  action,
  illustration = false,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  illustration?: boolean;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-border bg-surface px-6 py-10 text-center">
      {illustration && (
        <Image src="/assets/images/illustration-empty-tasks.svg" alt="" width={240} height={180} className="mb-4 h-28 w-auto" />
      )}
      <p className="font-semibold">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
