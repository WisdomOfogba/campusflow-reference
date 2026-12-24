"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import { ExclamationCircleIcon, FlagIcon } from "@heroicons/react/16/solid";
import type { Course, Task } from "@/types";
import { cn } from "@/lib/utils";
import { formatDue, formatDueLong } from "@/lib/dates";
import { dueDate, isDone, isOverdue, subtaskProgress } from "@/lib/tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { CourseLabel } from "@/components/courses/course-label";
import { TaskCheckbox } from "@/components/tasks/task-checkbox";

/** One task in a grouped list (DESIGN_RESEARCH §4). */
export function TaskRow({
  task,
  course,
  now,
  showCourse = true,
}: {
  task: Task;
  course: Course | undefined;
  now: Date;
  showCourse?: boolean;
}) {
  const { openTask, selectedTaskId, recentlyCompletedIds, setDone } = useUi();
  const done = isDone(task);
  // Completed during this page visit and still shown in its open group: dim it in place.
  const justCompleted = done && recentlyCompletedIds.has(task.id);
  const overdue = isOverdue(task, now);
  const progress = subtaskProgress(task);
  const due = dueDate(task);
  const selected = selectedTaskId === task.id;

  return (
    <li
      className={cn(
        "group/row @container relative flex items-start gap-3 px-3 py-2.5 transition-colors sm:px-4",
        "hover:bg-surface-muted",
        // The check animates first; then the row settles into a darker, completed state.
        justCompleted && "bg-surface-muted/80 delay-200 duration-500",
        selected && "bg-surface-muted before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-primary",
      )}
    >
      <TaskCheckbox
        checked={done}
        label={done ? `Mark “${task.title}” as not done` : `Mark “${task.title}” as done`}
        onChange={(checked) => setDone(task, checked)}
      />
      <button
        type="button"
        onClick={() => openTask(task.id)}
        aria-current={selected ? "true" : undefined}
        className="flex min-w-0 flex-1 flex-col gap-1 rounded-md py-1.5 text-left @lg:flex-row @lg:items-start @lg:gap-4"
      >
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "line-clamp-2 font-medium break-words transition-colors delay-150 duration-300 @lg:line-clamp-1",
              done && "text-muted-foreground",
            )}
          >
            {/* Strike line draws across the title when completed (cf-strike in globals.css). */}
            <span className="cf-strike" data-done={done}>
              {task.title}
            </span>
          </span>
          <span
            className={cn(
              "mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted-foreground transition-opacity delay-200 duration-500",
              justCompleted && "opacity-70",
            )}
          >
            {showCourse && <CourseLabel course={course} />}
            {progress && <span className="tabular-nums">{progress.label} subtasks</span>}
            {task.priority === "high" && !done && (
              <span className="inline-flex items-center gap-1 text-warning">
                <FlagIcon className="size-4" aria-hidden />
                High priority
              </span>
            )}
          </span>
        </span>
        <span
          className={cn(
            "shrink-0 text-sm tabular-nums @lg:pt-0.5 @lg:text-right",
            overdue ? "inline-flex items-center gap-1 font-medium text-danger" : "text-muted-foreground",
          )}
        >
          {overdue && <ExclamationCircleIcon className="size-4" aria-hidden />}
          {overdue && <span>Overdue ·</span>}
          <time dateTime={task.due} title={formatDueLong(due)}>
            {formatDue(due, now)}
          </time>
        </span>
      </button>
      <RowMenu task={task} />
    </li>
  );
}

/** Overflow actions on a native popover (light dismiss + Escape built in). */
function RowMenu({ task }: { task: Task }) {
  const { openEdit, requestDelete, openTask } = useUi();
  const id = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu if the route is hidden by <Activity>.
  useLayoutEffect(() => {
    const popover = popoverRef.current;
    return () => {
      if (popover?.matches(":popover-open")) popover.hidePopover();
    };
  }, []);

  const position = () => {
    const button = buttonRef.current;
    const popover = popoverRef.current;
    if (!button || !popover) return;
    const r = button.getBoundingClientRect();
    const openUp = r.bottom + 140 > window.innerHeight;
    popover.style.inset = "auto";
    popover.style.right = `${Math.max(8, window.innerWidth - r.right)}px`;
    if (openUp) popover.style.bottom = `${window.innerHeight - r.top + 4}px`;
    else popover.style.top = `${r.bottom + 4}px`;
  };

  const run = (fn: () => void) => {
    popoverRef.current?.hidePopover();
    fn();
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        popoverTarget={id}
        onClick={position}
        aria-label={`More actions for “${task.title}”`}
        className="mt-0.5 grid size-11 shrink-0 sm:mt-1 sm:size-9 place-items-center rounded-md text-muted-foreground hover:bg-surface hover:text-foreground sm:opacity-0 sm:group-hover/row:opacity-100 sm:group-focus-within/row:opacity-100 pointer-coarse:opacity-100"
      >
        <EllipsisHorizontalIcon className="size-5" aria-hidden />
      </button>
      <div
        ref={popoverRef}
        id={id}
        popover="auto"
        className="m-0 w-44 rounded-lg border border-border bg-surface-raised p-1 text-sm text-foreground shadow-overlay"
      >
        <MenuButton onClick={() => run(() => openTask(task.id))}>Open details</MenuButton>
        <MenuButton onClick={() => run(() => openEdit(task.id))}>Edit</MenuButton>
        <MenuButton danger onClick={() => run(() => requestDelete(task.id))}>
          Delete
        </MenuButton>
      </div>
    </>
  );
}

function MenuButton({ children, onClick, danger }: { children: string; onClick: () => void; danger?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-10 w-full items-center rounded-md px-3 text-left hover:bg-surface-muted",
        danger && "text-danger hover:bg-danger-soft",
      )}
    >
      {children}
    </button>
  );
}
