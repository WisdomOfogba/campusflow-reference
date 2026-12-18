"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { Priority, Task, TaskDraft } from "@/types";
import { addDays, atTime, startOfDay, toDateTimeLocalValue } from "@/lib/dates";
import { NOTES_MAX, PRIORITY_LABEL, TITLE_MAX } from "@/lib/tasks";
import { addTask, updateTask } from "@/lib/task-store";
import { COURSES } from "@/lib/mock-data";
import { announce } from "@/lib/announcer";
import { useTaskState } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { Dialog } from "@/components/ui/dialog";

type Errors = Partial<Record<"title" | "due" | "notes", string>>;

export function validateDraft(values: { title: string; due: string; notes: string }): Errors {
  const errors: Errors = {};
  const title = values.title.trim();
  if (!title) errors.title = "Enter a task title.";
  else if (title.length > TITLE_MAX) errors.title = `Keep the title under ${TITLE_MAX} characters (now ${title.length}).`;
  if (!values.due || Number.isNaN(Date.parse(values.due))) errors.due = "Choose a due date and time.";
  if (values.notes.length > NOTES_MAX) errors.notes = `Keep notes under ${NOTES_MAX} characters.`;
  return errors;
}

/** Create/edit dialog, opened from any "Add task" or "Edit" control. */
export function TaskFormHost() {
  const { form, closeForm, openTask } = useUi();
  const state = useTaskState();
  const titleId = useId();
  if (state.status !== "ready") return null;
  const task = form?.mode === "edit" ? state.tasks.find((t) => t.id === form.taskId) : undefined;
  const open = form !== null && (form.mode === "create" || !!task);

  return (
    <Dialog open={open} onClose={closeForm} labelledBy={titleId}>
      {form && (
        <TaskForm
          key={form.mode === "edit" ? form.taskId : "create"}
          titleId={titleId}
          task={task}
          defaultCourseId={form.mode === "create" ? form.courseId : undefined}
          now={new Date(state.now)}
          onCancel={closeForm}
          onSaved={(id, created) => {
            closeForm();
            announce(created ? "Task added" : "Task saved");
            if (created) openTask(id);
          }}
        />
      )}
    </Dialog>
  );
}

function TaskForm({
  titleId,
  task,
  defaultCourseId,
  now,
  onCancel,
  onSaved,
}: {
  titleId: string;
  task?: Task;
  defaultCourseId?: string;
  now: Date;
  onCancel: () => void;
  onSaved: (id: string, created: boolean) => void;
}) {
  const ids = { title: useId(), course: useId(), due: useId(), priority: useId(), notes: useId() };
  const [values, setValues] = useState(() => ({
    title: task?.title ?? "",
    courseId: task?.courseId ?? defaultCourseId ?? "",
    due: toDateTimeLocalValue(task ? new Date(task.due) : atTime(addDays(startOfDay(now), 1), "17:00")),
    priority: (task?.priority ?? "medium") as Priority,
    notes: task?.notes ?? "",
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof typeof values>(key: K, value: (typeof values)[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted) setErrors(validateDraft(next)); // re-validate on change once shown
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateDraft(values);
    setErrors(found);
    const first = (["title", "due", "notes"] as const).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(ids[first])}`)?.focus();
      return;
    }
    const draft: TaskDraft = {
      title: values.title.trim(),
      courseId: values.courseId || null,
      due: new Date(values.due).toISOString(),
      priority: values.priority,
      notes: values.notes.trim(),
    };
    if (task) {
      updateTask(task.id, draft);
      onSaved(task.id, false);
    } else {
      onSaved(addTask(draft), true);
    }
  };

  const field = "mt-1.5 w-full rounded-md border border-border-strong bg-surface px-3 text-base aria-[invalid=true]:border-danger";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex max-h-[90dvh] flex-col">
      <div className="border-b border-border px-5 py-4">
        <h2 id={titleId} className="text-xl font-semibold">
          {task ? "Edit task" : "Add task"}
        </h2>
      </div>
      <div className="flex flex-col gap-4 overflow-y-auto px-5 py-5">
        <div>
          <label htmlFor={ids.title} className="text-sm font-medium">
            Title
          </label>
          <input
            id={ids.title}
            name="title"
            autoComplete="off"
            autoFocus
            value={values.title}
            onChange={(e) => set("title", e.target.value)}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? `${ids.title}-error` : undefined}
            className={`${field} h-11`}
          />
          {errors.title && <FieldError id={`${ids.title}-error`}>{errors.title}</FieldError>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={ids.course} className="text-sm font-medium">
              Course <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <select id={ids.course} name="course" value={values.courseId} onChange={(e) => set("courseId", e.target.value)} className={`${field} h-11`}>
              <option value="">No course</option>
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} · {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={ids.priority} className="text-sm font-medium">
              Priority
            </label>
            <select
              id={ids.priority}
              name="priority"
              value={values.priority}
              onChange={(e) => set("priority", e.target.value as Priority)}
              className={`${field} h-11`}
            >
              {(["high", "medium", "low"] as const).map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_LABEL[p]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor={ids.due} className="text-sm font-medium">
            Due
          </label>
          <input
            id={ids.due}
            name="due"
            type="datetime-local"
            value={values.due}
            onChange={(e) => set("due", e.target.value)}
            aria-invalid={!!errors.due}
            aria-describedby={errors.due ? `${ids.due}-error` : undefined}
            className={`${field} h-11`}
          />
          {errors.due && <FieldError id={`${ids.due}-error`}>{errors.due}</FieldError>}
        </div>
        <div>
          <label htmlFor={ids.notes} className="text-sm font-medium">
            Notes <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id={ids.notes}
            name="notes"
            rows={4}
            value={values.notes}
            onChange={(e) => set("notes", e.target.value)}
            aria-invalid={!!errors.notes}
            aria-describedby={errors.notes ? `${ids.notes}-error` : undefined}
            className={`${field} py-2`}
          />
          {errors.notes && <FieldError id={`${ids.notes}-error`}>{errors.notes}</FieldError>}
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-border px-5 py-4">
        <button type="button" onClick={onCancel} className="h-11 rounded-md border border-border-strong bg-surface px-4 font-medium hover:bg-surface-muted">
          Cancel
        </button>
        <button type="submit" className="h-11 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary-hover">
          {task ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-1 text-sm text-danger">
      {children}
    </p>
  );
}
