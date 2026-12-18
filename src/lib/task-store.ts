import type { Subtask, Task, TaskDraft } from "@/types";
import { createSeedTasks } from "@/lib/mock-data";

/**
 * Single source of truth for tasks, persisted to localStorage.
 *
 * Read with useSyncExternalStore (see src/hooks/use-tasks.ts). The server snapshot
 * is a constant "loading" state, so prerendered HTML never depends on the clock or
 * on storage; the real state is created on the client when the first component subscribes.
 */

export const STORAGE_KEY = "campusflow:v1";
const VERSION = 1;

export type StorageStatus = "ok" | "read-error" | "write-error" | "unavailable";

export type ReadyState = {
  status: "ready";
  tasks: Task[];
  /** Epoch ms captured on the client; refreshed when the tab becomes visible. */
  now: number;
  /** True while the user is looking at generated sample tasks. */
  isSample: boolean;
  storage: StorageStatus;
  storageNoticeDismissed: boolean;
};
export type TaskState = { status: "loading" } | ReadyState;

const LOADING: TaskState = { status: "loading" };
let state: TaskState = LOADING;
const listeners = new Set<() => void>();
let windowListenersAttached = false;

function emit() {
  for (const listener of listeners) listener();
}

const isString = (v: unknown): v is string => typeof v === "string";

function isSubtask(v: unknown): v is Subtask {
  const s = v as Subtask;
  return !!s && isString(s.id) && isString(s.title) && typeof s.done === "boolean";
}

/** Structural validation of stored data: never trust localStorage. */
export function isTask(v: unknown): v is Task {
  const t = v as Task;
  return (
    !!t &&
    isString(t.id) &&
    isString(t.title) &&
    (t.courseId === null || isString(t.courseId)) &&
    isString(t.due) &&
    !Number.isNaN(Date.parse(t.due)) &&
    (t.priority === "low" || t.priority === "medium" || t.priority === "high") &&
    isString(t.notes) &&
    Array.isArray(t.subtasks) &&
    t.subtasks.every(isSubtask) &&
    (t.completedAt === null || isString(t.completedAt)) &&
    isString(t.createdAt)
  );
}

type Loaded = { tasks: Task[]; isSample: boolean; storage: StorageStatus; firstVisit: boolean };

function readStorage(now: Date): Loaded {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return { tasks: createSeedTasks(now), isSample: true, storage: "unavailable", firstVisit: false };
  }
  if (raw === null) return { tasks: createSeedTasks(now), isSample: true, storage: "ok", firstVisit: true };
  try {
    const data: unknown = JSON.parse(raw);
    const d = data as { version?: unknown; tasks?: unknown; isSample?: unknown };
    if (d && d.version === VERSION && Array.isArray(d.tasks) && d.tasks.every(isTask)) {
      return { tasks: d.tasks, isSample: d.isSample === true, storage: "ok", firstVisit: false };
    }
  } catch {
    // fall through to read-error
  }
  return { tasks: createSeedTasks(now), isSample: true, storage: "read-error", firstVisit: false };
}

function persist() {
  if (state.status !== "ready" || state.storage === "unavailable") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: VERSION, tasks: state.tasks, isSample: state.isSample }),
    );
    // A successful write replaces unreadable data, so a read error is resolved.
    if (state.storage === "read-error" || state.storage === "write-error") state = { ...state, storage: "ok" };
  } catch {
    state = { ...state, storage: "write-error", storageNoticeDismissed: false };
  }
}

function init() {
  if (state.status !== "loading") return;
  const now = new Date();
  const loaded = readStorage(now);
  state = {
    status: "ready",
    tasks: loaded.tasks,
    now: now.getTime(),
    isSample: loaded.isSample,
    storage: loaded.storage,
    storageNoticeDismissed: false,
  };
  if (loaded.firstVisit) persist();
}

function onVisibilityChange() {
  if (document.visibilityState === "visible" && state.status === "ready") {
    state = { ...state, now: Date.now() };
    emit();
  }
}

function onStorage(event: StorageEvent) {
  // Another tab changed our data: reload it.
  if (event.key !== STORAGE_KEY || state.status !== "ready") return;
  const loaded = readStorage(new Date(state.now));
  state = { ...state, tasks: loaded.tasks, isSample: loaded.isSample, storage: loaded.storage };
  emit();
}

export function subscribe(listener: () => void): () => void {
  init();
  listeners.add(listener);
  if (!windowListenersAttached) {
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("storage", onStorage);
    windowListenersAttached = true;
  }
  return () => listeners.delete(listener);
}

export const getSnapshot = (): TaskState => state;
export const getServerSnapshot = (): TaskState => LOADING;

/* ---------------------------------------------------------------- actions */

function update(fn: (tasks: Task[]) => Task[]) {
  if (state.status !== "ready") return;
  state = { ...state, tasks: fn(state.tasks) };
  persist();
  emit();
}

const newId = () => crypto.randomUUID();
const mapTask = (id: string, fn: (t: Task) => Task) => (tasks: Task[]) => tasks.map((t) => (t.id === id ? fn(t) : t));

export function addTask(draft: TaskDraft): string {
  const id = newId();
  const task: Task = { ...draft, id, subtasks: [], completedAt: null, createdAt: new Date().toISOString() };
  update((tasks) => [...tasks, task]);
  return id;
}

export function updateTask(id: string, draft: TaskDraft) {
  update(mapTask(id, (t) => ({ ...t, ...draft })));
}

export function setTaskDone(id: string, done: boolean) {
  update(mapTask(id, (t) => ({ ...t, completedAt: done ? new Date().toISOString() : null })));
}

export function deleteTask(id: string) {
  update((tasks) => tasks.filter((t) => t.id !== id));
}

export function addSubtask(taskId: string, title: string) {
  const subtask: Subtask = { id: newId(), title, done: false };
  update(mapTask(taskId, (t) => ({ ...t, subtasks: [...t.subtasks, subtask] })));
}

export function toggleSubtask(taskId: string, subtaskId: string) {
  update(
    mapTask(taskId, (t) => ({
      ...t,
      subtasks: t.subtasks.map((s) => (s.id === subtaskId ? { ...s, done: !s.done } : s)),
    })),
  );
}

export function deleteSubtask(taskId: string, subtaskId: string) {
  update(mapTask(taskId, (t) => ({ ...t, subtasks: t.subtasks.filter((s) => s.id !== subtaskId) })));
}

export function resetToSampleData() {
  if (state.status !== "ready") return;
  const now = new Date();
  state = { ...state, tasks: createSeedTasks(now), now: now.getTime(), isSample: true };
  persist();
  emit();
}

export function clearAllTasks() {
  if (state.status !== "ready") return;
  state = { ...state, tasks: [], isSample: false };
  persist();
  emit();
}

export function keepSampleTasks() {
  if (state.status !== "ready") return;
  state = { ...state, isSample: false };
  persist();
  emit();
}

export function dismissStorageNotice() {
  if (state.status !== "ready") return;
  state = { ...state, storageNoticeDismissed: true };
  emit();
}
