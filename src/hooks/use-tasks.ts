"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe, type TaskState } from "@/lib/task-store";

/** Current task state. "loading" during prerender and hydration, then "ready". */
export function useTaskState(): TaskState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
