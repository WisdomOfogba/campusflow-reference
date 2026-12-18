"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode } from "react";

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
};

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
  const detailTrigger = useRef<Element | null>(null);

  // Route changed: drop the selection so returning to a route doesn't reopen it.
  // "Adjust state while rendering" (react.dev/learn/you-might-not-need-an-effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setDetail(null);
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
    }),
    [sidebarCollapsed, selectedTaskId, openTask, closeTask, form, confirmDeleteId],
  );

  return <UiContext value={value}>{children}</UiContext>;
}
