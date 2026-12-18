"use client";

import { useTaskState } from "@/hooks/use-tasks";
import { isOverdue } from "@/lib/tasks";

/** Number of open tasks past their deadline (0 while loading). */
export function useOverdueCount(): number {
  const state = useTaskState();
  if (state.status !== "ready") return 0;
  const now = new Date(state.now);
  return state.tasks.filter((t) => isOverdue(t, now)).length;
}
