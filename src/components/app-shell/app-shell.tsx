"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { UiProvider, useUi } from "@/components/app-shell/ui-context";
import { Sidebar } from "@/components/app-shell/sidebar";
import { AddTaskFab, BottomNav, MobileTopBar } from "@/components/app-shell/mobile-nav";
import { Announcer } from "@/components/app-shell/notices";
import { TaskDetailHost } from "@/components/tasks/task-detail";
import { TaskFormHost } from "@/components/tasks/task-form";
import { ConfirmDeleteHost } from "@/components/tasks/confirm-delete";

/** Application frame: navigation, main landmark and the shared overlays. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <UiProvider>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface-raised focus:px-4 focus:py-2 focus:shadow-overlay"
        >
          Skip to main content
        </a>
        <MobileTopBar />
        <Sidebar />
        <Frame>{children}</Frame>
        <BottomNav />
        <AddTaskFab />
        <TaskDetailHost />
        <TaskFormHost />
        <ConfirmDeleteHost />
        <Announcer />
      </MotionConfig>
    </UiProvider>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const { sidebarCollapsed, selectedTaskId } = useUi();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  return (
    <div
      className={cn(
        "flex min-h-full flex-1 flex-col md:pl-16",
        !sidebarCollapsed && "lg:pl-60",
        // The non-modal detail panel docks on the right; keep content visible beside it.
        selectedTaskId && isDesktop && "lg:pr-[420px]",
      )}
    >
      <main id="main" tabIndex={-1} className="flex-1 pb-28 outline-none md:pb-0">
        {children}
      </main>
    </div>
  );
}
