import type { Priority, Task, TaskFilters } from "@/types";
import { addDays, dayDiff, startOfDay } from "@/lib/dates";

export const PRIORITY_RANK: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
export const PRIORITY_LABEL: Record<Priority, string> = { high: "High", medium: "Medium", low: "Low" };

export const DEFAULT_FILTERS: TaskFilters = { courseId: "all", status: "open", priority: "all", sort: "due-asc" };

export const isDone = (t: Task) => t.completedAt !== null;
export const dueDate = (t: Task) => new Date(t.due);

export function isOverdue(t: Task, now: Date): boolean {
  return !isDone(t) && dueDate(t).getTime() < now.getTime();
}

export function byDueAsc(a: Task, b: Task): number {
  return a.due.localeCompare(b.due) || a.title.localeCompare(b.title);
}

export function sortTasks(tasks: Task[], sort: TaskFilters["sort"]): Task[] {
  const copy = [...tasks];
  if (sort === "due-desc") return copy.sort((a, b) => byDueAsc(b, a));
  if (sort === "priority")
    return copy.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || byDueAsc(a, b));
  return copy.sort(byDueAsc);
}

/** Open tasks in a list (excludes completed tasks still shown in place after being checked). */
export const openCount = (tasks: Task[]) => tasks.filter((t) => !isDone(t)).length;

/**
 * `keepOpen`: ids of tasks completed during the current page visit. They still match the
 * "open" status, so they stay in place (dimmed) until the user leaves the page.
 */
export function filterTasks(tasks: Task[], f: TaskFilters, keepOpen?: ReadonlySet<string>): Task[] {
  return tasks.filter(
    (t) =>
      (f.courseId === "all" || (f.courseId === "none" ? t.courseId === null : t.courseId === f.courseId)) &&
      (f.status === "all" || (f.status === "done" ? isDone(t) : !isDone(t) || !!keepOpen?.has(t.id))) &&
      (f.priority === "all" || t.priority === f.priority),
  );
}

export type TaskGroups = {
  overdue: Task[];
  today: Task[];
  thisWeek: Task[];
  later: Task[];
  completedToday: Task[];
  completed: Task[];
};

/**
 * Groups for the dashboard and task list, all sorted by due date.
 * Overdue = open and past due (including earlier today). Today = open, due later today.
 * This week = open, due within the next 7 calendar days (excluding today).
 * Tasks in `keepOpen` (completed during this page visit) appear in both their open group and
 * the completed groups, so "Completed today" is always up to date.
 */
export function groupTasks(tasks: Task[], now: Date, keepOpen?: ReadonlySet<string>): TaskGroups {
  const groups: TaskGroups = { overdue: [], today: [], thisWeek: [], later: [], completedToday: [], completed: [] };
  const weekEnd = addDays(startOfDay(now), 8);
  for (const t of [...tasks].sort(byDueAsc)) {
    if (isDone(t)) {
      groups.completed.push(t);
      if (dayDiff(new Date(t.completedAt as string), now) === 0) groups.completedToday.push(t);
      // Completed during this page visit: also keep it in its original open group (shown dimmed).
      if (!keepOpen?.has(t.id)) continue;
    }
    const due = dueDate(t);
    if (due.getTime() < now.getTime()) groups.overdue.push(t);
    else if (dayDiff(now, due) === 0) groups.today.push(t);
    else if (due < weekEnd) groups.thisWeek.push(t);
    else groups.later.push(t);
  }
  groups.completed.reverse(); // most recently due first
  return groups;
}

/** "2 of 5" or null when there are no subtasks. */
export function subtaskProgress(t: Task): { done: number; total: number; label: string } | null {
  if (t.subtasks.length === 0) return null;
  const done = t.subtasks.filter((s) => s.done).length;
  return { done, total: t.subtasks.length, label: `${done} of ${t.subtasks.length}` };
}

/** Bucket open tasks by calendar day (key = yyyy-mm-dd of local start of day). */
export function groupByDay(tasks: Task[]): { day: Date; tasks: Task[] }[] {
  const map = new Map<number, Task[]>();
  for (const t of [...tasks].sort(byDueAsc)) {
    const key = startOfDay(dueDate(t)).getTime();
    map.set(key, [...(map.get(key) ?? []), t]);
  }
  return [...map.entries()].map(([key, list]) => ({ day: new Date(key), tasks: list }));
}

export const TITLE_MAX = 120;
export const NOTES_MAX = 1000;
