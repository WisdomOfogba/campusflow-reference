"use client";

import { useId } from "react";
import { deleteTask } from "@/lib/task-store";
import { announce } from "@/lib/announcer";
import { useTaskState } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { Dialog } from "@/components/ui/dialog";
import { ConfirmBody } from "@/components/ui/confirm-body";

/** Delete confirmation for a task. */
export function ConfirmDeleteHost() {
  const { confirmDeleteId, closeConfirm, selectedTaskId, closeTask } = useUi();
  const state = useTaskState();
  const titleId = useId();
  const descId = useId();
  const task = state.status === "ready" && confirmDeleteId ? state.tasks.find((t) => t.id === confirmDeleteId) : undefined;

  return (
    <Dialog open={!!task} onClose={closeConfirm} labelledBy={titleId} describedBy={descId}>
      {task && (
        <ConfirmBody
          titleId={titleId}
          descId={descId}
          title="Delete this task?"
          description={`“${task.title}” and its subtasks will be removed from this device. This can’t be undone.`}
          confirmLabel="Delete task"
          onCancel={closeConfirm}
          onConfirm={() => {
            closeConfirm();
            if (selectedTaskId === task.id) closeTask();
            deleteTask(task.id);
            announce("Task deleted");
          }}
        />
      )}
    </Dialog>
  );
}
