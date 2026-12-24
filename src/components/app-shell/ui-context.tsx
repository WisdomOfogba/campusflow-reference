"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import type { Task } from "@/types";
import { setTaskDone } from "@/lib/task-store";
import { announce } from "@/lib/announcer";

type FormState = { mode: "create"; courseId?: string } | { mode: "edit"; taskId: string } | null;

type UiContextValue = {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  /** Task open in the detail panel/sheet on the current route, if any. */
  selectedTaskId: string | null;
  openTask: (id: string) => void;
  closeTask: () => void;
  form: FormState;
  openCreate: (courseId?: string) => void;
  openEdit: (taskId: string) => void;
  closeForm: () => void;
  confirmDeleteId: string | null;
  requestDelete: (taskId: string) => void;
  closeConfirm: () => void;
  /**
   * Tasks completed on the current page visit. They stay in place (dimmed) so the change is
   * visible, while the store already lists them under "Completed today". Cleared on navigation.
   */
  recentlyCompletedIds: ReadonlySet<string>;
  /** Complete or reopen a task from any control (row checkbox, detail panel). */
  setDone: (task: Task, done: boolean) => void;
};

const NO_IDS: ReadonlySet<string> = new Set();

const UiContext = createContext<UiContextValue | null>(null);

export function useUi(): UiContextValue {
  const ctx = use(UiContext);
  if (!ctx) throw new Error("useUi must be used inside <UiProvider>");
  return ctx;
}

/** Focus `el` if it is still in the document, otherwise the main landmark. */
export function restoreFocus(el: Element | null) {
  requestAnimationFrame(() => {
    if (el instanceof HTMLElement && el.isConnected && el.offsetParent !== null) el.focus();
    else document.getElementById("main")?.focus();
  });
}

export function UiProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  // The detail selection remembers the route it was opened on, so it never shows
  // on another route; the pathname check below also clears it on navigation.
  const [detail, setDetail] = useState<{ id: string; pathname: string } | null>(null);
  const [form, setForm] = useState<FormState>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [recentlyCompletedIds, setRecentlyCompletedIds] = useState<ReadonlySet<string>>(NO_IDS);
  const detailTrigger = useRef<Element | null>(null);

  // Route changed: drop the selection so returning to a route doesn't reopen it.
  // "Adjust state while rendering" (react.dev/learn/you-might-not-need-an-effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  // It also ends the "recently completed" display: on the next visit those tasks appear only
  // under Completed. (Routes hidden by <Activity> keep their state, so this lives here.)
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setDetail(null);
    setRecentlyCompletedIds(NO_IDS);
  }
  const selectedTaskId = detail && detail.pathname === pathname ? detail.id : null;

  const openTask = useCallback(
    (id: string) => {
      detailTrigger.current = document.activeElement;
      setDetail({ id, pathname });
    },
    [pathname],
  );
  const closeTask = useCallback(() => {
    setDetail(null);
    restoreFocus(detailTrigger.current);
  }, []);

  const setDone = useCallback((task: Task, done: boolean) => {
    // The store updates immediately (persisted; "Completed today" updates even if the user
    // leaves at once). Only the on-page presentation is deferred.
    setTaskDone(task.id, done);
    setRecentlyCompletedIds((prev) => {
      const next = new Set(prev);
      if (done) next.add(task.id);
      else next.delete(task.id);
      return next;
    });
    announce(done ? "Task completed. It’s now in Completed today." : "Task reopened");
  }, []);

  const value = useMemo<UiContextValue>(
    () => ({
      sidebarCollapsed,
      toggleSidebar: () => setSidebarCollapsed((c) => !c),
      selectedTaskId,
      openTask,
      closeTask,
      form,
      openCreate: (courseId) => setForm({ mode: "create", courseId }),
      openEdit: (taskId) => setForm({ mode: "edit", taskId }),
      closeForm: () => setForm(null),
      confirmDeleteId,
      requestDelete: (taskId) => setConfirmDeleteId(taskId),
      closeConfirm: () => setConfirmDeleteId(null),
      recentlyCompletedIds,
      setDone,
    }),
    [sidebarCollapsed, selectedTaskId, openTask, closeTask, form, confirmDeleteId, recentlyCompletedIds, setDone],
  );

  return <UiContext value={value}>{children}</UiContext>;
}
