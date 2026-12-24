"use client";

import { useId, useState } from "react";
import { ExclamationCircleIcon, PlusIcon } from "@heroicons/react/20/solid";
import type { TaskFilters } from "@/types";
import { DEFAULT_FILTERS, filterTasks, groupTasks, openCount, PRIORITY_LABEL, sortTasks } from "@/lib/tasks";
import { COURSES } from "@/lib/mock-data";
import { useTaskState } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { DataNotices } from "@/components/app-shell/notices";
import { TaskGroup } from "@/components/tasks/task-group";
import { EmptyState, TaskListSkeleton } from "@/components/tasks/states";

export function TasksView() {
  const state = useTaskState();
  const { openCreate } = useUi();
  // View state: kept when the route is hidden by <Activity> (intentional, see preserving-ui-state guide).
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const isDefault = JSON.stringify(filters) === JSON.stringify(DEFAULT_FILTERS);

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">Tasks</h1>
          <p className="mt-1 text-muted-foreground">Everything you need to hand in, sorted by deadline.</p>
        </div>
        <button
          type="button"
          onClick={() => openCreate()}
          className="hidden h-11 items-center gap-2 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary-hover md:inline-flex"
        >
          <PlusIcon className="size-5" aria-hidden /> Add task
        </button>
      </header>

      <FilterBar filters={filters} onChange={setFilters} />
      <DataNotices />

      {state.status !== "ready" ? (
        <TaskListSkeleton groups={3} />
      ) : (
        <Results
          filters={filters}
          tasks={state.tasks}
          now={new Date(state.now)}
          onClear={() => setFilters(DEFAULT_FILTERS)}
          isDefault={isDefault}
          onAdd={() => openCreate()}
        />
      )}
    </div>
  );
}

function Results({
  filters,
  tasks,
  now,
  onClear,
  isDefault,
  onAdd,
}: {
  filters: TaskFilters;
  tasks: Parameters<typeof filterTasks>[0];
  now: Date;
  onClear: () => void;
  isDefault: boolean;
  onAdd: () => void;
}) {
  const { recentlyCompletedIds } = useUi();
  if (tasks.length === 0) {
    return (
      <EmptyState
        illustration
        title="No tasks yet"
        description="Add an assignment, reading or revision session to get started."
        action={
          <button type="button" onClick={onAdd} className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary-hover">
            <PlusIcon className="size-5" aria-hidden /> Add task
          </button>
        }
      />
    );
  }

  // Rows shown: includes tasks completed on this visit (dimmed in place). Count: real matches.
  const filtered = filterTasks(tasks, filters, recentlyCompletedIds);
  const matching = filterTasks(tasks, filters).length;
  const summary = (
    <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
      <p role="status" aria-live="polite">
        {matching === 1 ? "1 task" : `${matching} tasks`}
      </p>
      {!isDefault && (
        <button type="button" onClick={onClear} className="h-9 rounded-md px-2 font-medium text-foreground underline underline-offset-2 hover:bg-surface-muted">
          Clear filters
        </button>
      )}
    </div>
  );

  if (filtered.length === 0) {
    return (
      <>
        {summary}
        <EmptyState
          title="No tasks match these filters"
          description="Try another course or status, or clear the filters."
          action={
            <button type="button" onClick={onClear} className="h-11 rounded-md border border-border-strong bg-surface px-4 font-medium hover:bg-surface-muted">
              Clear filters
            </button>
          }
        />
      </>
    );
  }

  // Due-date order reads best grouped by urgency; other sorts show one flat list.
  if (filters.sort === "due-asc") {
    const g = groupTasks(filtered, now, recentlyCompletedIds);
    return (
      <>
        {summary}
        <TaskGroup title="Overdue" tone="danger" icon={<ExclamationCircleIcon className="size-5" aria-hidden />} tasks={g.overdue} count={openCount(g.overdue)} courses={COURSES} now={now} />
        <TaskGroup title="Today" tasks={g.today} count={openCount(g.today)} courses={COURSES} now={now} />
        <TaskGroup title="Next 7 days" tasks={g.thisWeek} count={openCount(g.thisWeek)} courses={COURSES} now={now} />
        <TaskGroup title="Later" tasks={g.later} count={openCount(g.later)} courses={COURSES} now={now} />
        {/* key: remount when the status filter changes so defaultOpen is re-read (useState ignores later prop changes) */}
        <TaskGroup key={filters.status} title="Completed" tasks={g.completed} courses={COURSES} now={now} collapsible defaultOpen={filters.status === "done"} />
      </>
    );
  }
  return (
    <>
      {summary}
      <TaskGroup title="Results" tasks={sortTasks(filtered, filters.sort)} courses={COURSES} now={now} />
    </>
  );
}

function FilterBar({ filters, onChange }: { filters: TaskFilters; onChange: (f: TaskFilters) => void }) {
  const id = useId();
  const select =
    "mt-1 h-11 w-full rounded-md border border-border-strong bg-surface px-3 text-sm text-foreground";
  const set = <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) => onChange({ ...filters, [key]: value });

  return (
    <fieldset className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-surface p-3 sm:grid-cols-4">
      <legend className="sr-only">Filter and sort tasks</legend>
      <div>
        <label htmlFor={`${id}-course`} className="text-sm font-medium">
          Course
        </label>
        <select id={`${id}-course`} value={filters.courseId} onChange={(e) => set("courseId", e.target.value)} className={select}>
          <option value="all">All courses</option>
          {COURSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.code}
            </option>
          ))}
          <option value="none">No course</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-status`} className="text-sm font-medium">
          Status
        </label>
        <select id={`${id}-status`} value={filters.status} onChange={(e) => set("status", e.target.value as TaskFilters["status"])} className={select}>
          <option value="open">Open</option>
          <option value="done">Completed</option>
          <option value="all">All</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-priority`} className="text-sm font-medium">
          Priority
        </label>
        <select id={`${id}-priority`} value={filters.priority} onChange={(e) => set("priority", e.target.value as TaskFilters["priority"])} className={select}>
          <option value="all">Any priority</option>
          {(["high", "medium", "low"] as const).map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABEL[p]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-sort`} className="text-sm font-medium">
          Sort
        </label>
        <select id={`${id}-sort`} value={filters.sort} onChange={(e) => set("sort", e.target.value as TaskFilters["sort"])} className={select}>
          <option value="due-asc">Due soonest</option>
          <option value="due-desc">Due latest</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </fieldset>
  );
}
