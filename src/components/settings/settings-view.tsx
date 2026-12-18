"use client";

import { useId, useState } from "react";
import { clearAllTasks, resetToSampleData } from "@/lib/task-store";
import { announce } from "@/lib/announcer";
import { useTaskState } from "@/hooks/use-tasks";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmBody } from "@/components/ui/confirm-body";
import { DataNotices } from "@/components/app-shell/notices";

type Pending = "reset" | "clear" | null;

export function SettingsView() {
  const state = useTaskState();
  const [pending, setPending] = useState<Pending>(null);
  const titleId = useId();
  const descId = useId();
  const count = state.status === "ready" ? state.tasks.length : 0;

  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-8 px-4 py-6 md:px-8 md:py-8">
      <header>
        <h1 className="font-display text-2xl font-semibold">Settings</h1>
        <p className="mt-1 text-muted-foreground">Appearance and the data stored on this device.</p>
      </header>
      <DataNotices />

      <section aria-labelledby="appearance" className="rounded-lg border border-border bg-surface p-5">
        <h2 id="appearance" className="text-base font-semibold">
          Appearance
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          CampusFlow follows your device’s light or dark setting and respects reduced motion.
        </p>
      </section>

      <section aria-labelledby="data" className="rounded-lg border border-border bg-surface p-5">
        <h2 id="data" className="text-base font-semibold">
          Your data
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tasks are saved only in this browser. There is no account and nothing is sent to a server.
          {state.status === "ready" && ` You have ${count === 1 ? "1 task" : `${count} tasks`} saved.`}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setPending("reset")} className="h-11 rounded-md border border-border-strong bg-surface px-4 font-medium hover:bg-surface-muted">
            Reset to sample tasks
          </button>
          <button type="button" onClick={() => setPending("clear")} className="h-11 rounded-md border border-danger/50 px-4 font-medium text-danger hover:bg-danger-soft">
            Delete all tasks
          </button>
        </div>
      </section>

      <Dialog open={pending !== null} onClose={() => setPending(null)} labelledBy={titleId} describedBy={descId}>
        {pending && (
          <ConfirmBody
            titleId={titleId}
            descId={descId}
            title={pending === "reset" ? "Replace your tasks with sample tasks?" : "Delete all tasks?"}
            description={
              pending === "reset"
                ? "Your current tasks will be replaced with the sample set. This can’t be undone."
                : "Every task and subtask on this device will be removed. This can’t be undone."
            }
            confirmLabel={pending === "reset" ? "Reset tasks" : "Delete all"}
            onCancel={() => setPending(null)}
            onConfirm={() => {
              if (pending === "reset") {
                resetToSampleData();
                announce("Sample tasks restored");
              } else {
                clearAllTasks();
                announce("All tasks deleted");
              }
              setPending(null);
            }}
          />
        )}
      </Dialog>
    </div>
  );
}
