"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ExclamationTriangleIcon, InformationCircleIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { getAnnouncement, getServerAnnouncement, subscribeAnnouncements } from "@/lib/announcer";
import { dismissStorageNotice, keepSampleTasks } from "@/lib/task-store";
import { useTaskState } from "@/hooks/use-tasks";

/** Polite live region + short visual toast for confirmations ("Task added"). */
export function Announcer() {
  const announcement = useSyncExternalStore(subscribeAnnouncements, getAnnouncement, getServerAnnouncement);
  return (
    <>
      <div role="status" aria-live="polite" className="sr-only">
        {announcement?.message}
      </div>
      {announcement && (
        <div
          key={announcement.id}
          aria-hidden
          className="pointer-events-none fixed inset-x-0 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 flex justify-center px-4 md:bottom-6"
        >
          <p className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-ink-foreground shadow-overlay motion-safe:animate-[toast-in_180ms_var(--ease-out-quint)]">
            {announcement.message}
          </p>
        </div>
      )}
    </>
  );
}

/** Non-blocking notices about storage problems and sample data. */
export function DataNotices() {
  const state = useTaskState();
  const onSettings = usePathname() === "/settings";
  if (state.status !== "ready") return null;

  const storageMessage =
    state.storage === "read-error"
      ? "Saved tasks couldn’t be read, so sample tasks are shown. Your next change will replace the unreadable data."
      : state.storage === "write-error"
        ? "Couldn’t save on this device (storage may be full). Recent changes will be lost when you close the tab."
        : state.storage === "unavailable"
          ? "This browser blocks local storage, so changes won’t be saved after you close the tab."
          : null;

  return (
    <div className="flex flex-col gap-2 empty:hidden">
      {storageMessage && !state.storageNoticeDismissed && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-warning/40 bg-warning-soft px-4 py-3 text-sm">
          <ExclamationTriangleIcon className="mt-0.5 size-5 shrink-0 text-warning" aria-hidden />
          <p className="flex-1">{storageMessage}</p>
          <button
            type="button"
            onClick={dismissStorageNotice}
            aria-label="Dismiss storage notice"
            className="-m-1.5 grid size-11 place-items-center rounded-md hover:bg-surface sm:size-9"
          >
            <XMarkIcon className="size-5" aria-hidden />
          </button>
        </div>
      )}
      {state.isSample && state.storage === "ok" && (
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm sm:flex-row sm:items-center">
          <p className="flex flex-1 items-start gap-3">
            <InformationCircleIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden />
            <span>You’re looking at sample tasks. Keep them to explore, or clear them{onSettings ? " below" : " in Settings"}.</span>
          </p>
          <div className="flex gap-2 pl-8 sm:pl-0">
            {!onSettings && (
              <Link href="/settings" className="inline-flex h-11 items-center rounded-md px-3 font-medium hover:bg-surface-muted sm:h-9">
                Settings
              </Link>
            )}
            <button type="button" onClick={keepSampleTasks} className="h-11 rounded-md border border-border-strong px-3 font-medium hover:bg-surface-muted sm:h-9">
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
