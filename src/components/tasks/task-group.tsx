"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import type { Course, Task } from "@/types";
import { cn } from "@/lib/utils";
import { courseById } from "@/lib/courses";
import { TaskRow } from "@/components/tasks/task-row";

/** A titled group of task rows on one bordered surface. */
export function TaskGroup({
  title,
  tasks,
  courses,
  now,
  icon,
  tone = "default",
  collapsible = false,
  defaultOpen = true,
  headingLevel = 2,
  showCourse = true,
  emptyText,
  srLabelSuffix,
  count,
  children,
}: {
  /** Number shown next to the title; defaults to the number of rows. */
  count?: number;
  title: string;
  /** Extra context for screen readers when several groups share a visible title. */
  srLabelSuffix?: string;
  tasks: Task[];
  courses: Course[];
  now: Date;
  icon?: ReactNode;
  tone?: "default" | "danger";
  collapsible?: boolean;
  defaultOpen?: boolean;
  headingLevel?: 2 | 3;
  showCourse?: boolean;
  /** Shown instead of the list when there are no tasks; omit to hide the group. */
  emptyText?: ReactNode;
  children?: ReactNode;
}) {
  const headingId = useId();
  const listId = useId();
  const [open, setOpen] = useState(defaultOpen);
  if (tasks.length === 0 && emptyText === undefined) return null;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const expanded = !collapsible || open;

  const label = (
    <>
      {icon}
      <span>
        {title}
        {srLabelSuffix && <span className="sr-only"> {srLabelSuffix}</span>}
      </span>
      <span className="font-normal text-muted-foreground tabular-nums">{count ?? tasks.length}</span>
    </>
  );

  return (
    <section aria-labelledby={headingId}>
      <Heading
        id={headingId}
        className={cn("mb-2 flex items-center gap-2 text-base font-semibold", tone === "danger" && "text-danger")}
      >
        {collapsible ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((o) => !o)}
            className="-mx-1 flex min-h-11 items-center gap-2 rounded-md px-1"
          >
            {label}
            <ChevronDownIcon className={cn("size-5 text-muted-foreground transition-transform", !open && "-rotate-90")} aria-hidden />
          </button>
        ) : (
          label
        )}
      </Heading>
      {expanded &&
        (tasks.length > 0 ? (
          <ul id={listId} className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
            {tasks.map((t) => (
              <TaskRow key={t.id} task={t} course={courseById(courses, t.courseId)} now={now} showCourse={showCourse} />
            ))}
          </ul>
        ) : (
          <div id={listId} className="rounded-lg border border-dashed border-border bg-surface px-4 py-5 text-sm text-muted-foreground">
            {emptyText}
          </div>
        ))}
      {children}
    </section>
  );
}
