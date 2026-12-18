"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { PencilSquareIcon, TrashIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { CheckIcon, ExclamationCircleIcon } from "@heroicons/react/16/solid";
import type { Course, Task } from "@/types";
import { cn } from "@/lib/utils";
import { formatDue, formatDueLong } from "@/lib/dates";
import { dueDate, isDone, isOverdue, PRIORITY_LABEL, subtaskProgress, TITLE_MAX } from "@/lib/tasks";
import { addSubtask, deleteSubtask, setTaskDone, toggleSubtask } from "@/lib/task-store";
import { courseById } from "@/lib/courses";
import { COURSES } from "@/lib/mock-data";
import { announce } from "@/lib/announcer";
import { useTaskState } from "@/hooks/use-tasks";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useUi } from "@/components/app-shell/ui-context";
import { Dialog } from "@/components/ui/dialog";
import { CourseLabel } from "@/components/courses/course-label";

/**
 * Hosts the task detail: a non-modal side panel at ≥ 1024 px, a modal sheet below
 * (DESIGN_RESEARCH §5). Rendered once in the shell.
 */
export function TaskDetailHost() {
  const state = useTaskState();
  const { selectedTaskId, closeTask } = useUi();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const titleId = useId();

  const task = state.status === "ready" && selectedTaskId ? state.tasks.find((t) => t.id === selectedTaskId) : undefined;
  if (state.status !== "ready") return null;
  const now = new Date(state.now);

  if (isDesktop) {
    if (!task) return null;
    return (
      <DetailPanel key={task.id} titleId={titleId} onClose={closeTask}>
        <TaskDetailContent task={task} course={courseById(COURSES, task.courseId)} now={now} titleId={titleId} onClose={closeTask} />
      </DetailPanel>
    );
  }
  return (
    <Dialog open={!!task} onClose={closeTask} labelledBy={titleId} variant="sheet" dismissOnBackdrop>
      {task && <TaskDetailContent task={task} course={courseById(COURSES, task.courseId)} now={now} titleId={titleId} onClose={closeTask} />}
    </Dialog>
  );
}

/** Non-modal panel: the list stays usable; Escape (focus inside) closes it. */
function DetailPanel({ titleId, onClose, children }: { titleId: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, []);
  return (
    <aside
      ref={ref}
      aria-labelledby={titleId}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
      className="fixed inset-y-0 right-0 z-20 flex w-[420px] flex-col border-l border-border bg-surface-raised shadow-overlay motion-safe:animate-[panel-in_200ms_var(--ease-out-quint)]"
    >
      {children}
    </aside>
  );
}

function TaskDetailContent({
  task,
  course,
  now,
  titleId,
  onClose,
}: {
  task: Task;
  course: Course | undefined;
  now: Date;
  titleId: string;
  onClose: () => void;
}) {
  const { openEdit, requestDelete } = useUi();
  const done = isDone(task);
  const overdue = isOverdue(task, now);
  const due = dueDate(task);
  const progress = subtaskProgress(task);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-start gap-3 border-b border-border px-5 pt-4 pb-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">
            {course ? `${course.code} · ${course.title}` : "No course"}
          </p>
          <h2 id={titleId} tabIndex={-1} data-autofocus className="mt-1 text-xl font-semibold break-words outline-none">
            {task.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close task details"
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground"
        >
          <XMarkIcon className="size-5" aria-hidden />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <dl className="grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 text-sm">
          <dt className="text-muted-foreground">Status</dt>
          <dd>
            {done ? (
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-success-soft px-2 py-0.5 font-medium text-success">
                <CheckIcon className="size-4" aria-hidden /> Completed
              </span>
            ) : overdue ? (
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-danger-soft px-2 py-0.5 font-medium text-danger">
                <ExclamationCircleIcon className="size-4" aria-hidden /> Overdue
              </span>
            ) : (
              <span className="font-medium">Open</span>
            )}
          </dd>
          <dt className="text-muted-foreground">Due</dt>
          <dd>
            <time dateTime={task.due} className="tabular-nums">
              {formatDueLong(due)}
            </time>
            <span className="block text-muted-foreground">{formatDue(due, now)}</span>
          </dd>
          <dt className="text-muted-foreground">Course</dt>
          <dd>
            <CourseLabel course={course} />
          </dd>
          <dt className="text-muted-foreground">Priority</dt>
          <dd>{PRIORITY_LABEL[task.priority]}</dd>
        </dl>

        <section className="mt-6" aria-labelledby={`${titleId}-notes`}>
          <h3 id={`${titleId}-notes`} className="text-sm font-semibold">
            Notes
          </h3>
          <p className="mt-1.5 text-sm whitespace-pre-wrap text-muted-foreground">{task.notes || "No notes yet."}</p>
        </section>

        <Subtasks task={task} progressLabel={progress?.label} headingId={`${titleId}-subtasks`} />
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => requestDelete(task.id)}
          className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md px-3 font-medium text-danger hover:bg-danger-soft"
        >
          <TrashIcon className="size-5" aria-hidden /> <span className="sr-only sm:not-sr-only">Delete</span>
        </button>
        <button
          type="button"
          onClick={() => openEdit(task.id)}
          className="ml-auto inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-3 font-medium hover:bg-surface-muted"
        >
          <PencilSquareIcon className="size-5" aria-hidden /> <span className="sr-only sm:not-sr-only">Edit</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTaskDone(task.id, !done);
            announce(done ? "Task reopened" : "Task completed");
          }}
          className="inline-flex h-11 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary-hover"
        >
          {done ? "Reopen" : "Mark complete"}
        </button>
      </div>
    </div>
  );
}

function Subtasks({ task, progressLabel, headingId }: { task: Task; progressLabel?: string; headingId: string }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const errorId = useId();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = title.trim();
    if (!value) return setError("Enter a subtask title.");
    if (value.length > TITLE_MAX) return setError(`Keep it under ${TITLE_MAX} characters.`);
    addSubtask(task.id, value);
    setTitle("");
    setError(null);
    announce("Subtask added");
  };

  return (
    <section className="mt-6" aria-labelledby={headingId}>
      <h3 id={headingId} className="flex items-center gap-2 text-sm font-semibold">
        Subtasks
        {progressLabel && <span className="font-normal text-muted-foreground tabular-nums">{progressLabel}</span>}
      </h3>
      {task.subtasks.length > 0 && (
        <ul className="mt-2 divide-y divide-border rounded-lg border border-border">
          {task.subtasks.map((s) => (
            <li key={s.id} className="group flex items-center gap-2 pr-1 pl-2">
              <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 py-1.5 text-sm">
                <input
                  type="checkbox"
                  checked={s.done}
                  onChange={() => toggleSubtask(task.id, s.id)}
                  className="size-4 shrink-0 cursor-pointer rounded-sm accent-[var(--cf-primary)]"
                />
                <span className={cn("break-words", s.done && "text-muted-foreground line-through")}>{s.title}</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  deleteSubtask(task.id, s.id);
                  announce("Subtask deleted");
                }}
                aria-label={`Delete subtask “${s.title}”`}
                className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-danger-soft hover:text-danger"
              >
                <XMarkIcon className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={onSubmit} className="mt-2" noValidate>
        <label htmlFor={inputId} className="sr-only">
          New subtask
        </label>
        <div className="flex gap-2">
          <input
            id={inputId}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Add a subtask…"
            autoComplete="off"
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="h-11 min-w-0 flex-1 rounded-md border border-border-strong bg-surface px-3 text-sm placeholder:text-muted-foreground aria-[invalid=true]:border-danger"
          />
          <button type="submit" className="h-11 rounded-md border border-border-strong px-3 text-sm font-medium hover:bg-surface-muted">
            Add
          </button>
        </div>
        {error && (
          <p id={errorId} className="mt-1 text-sm text-danger">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
