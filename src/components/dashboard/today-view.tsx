"use client";

import Link from "next/link";
import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { PlusIcon } from "@heroicons/react/20/solid";
import type { ClassSession, Course } from "@/types";
import { cn } from "@/lib/utils";
import { addDays, formatLongDate, formatShortDate, formatTime, isSameDay, startOfWeek } from "@/lib/dates";
import { groupByDay, groupTasks, openCount } from "@/lib/tasks";
import { courseById, KIND_LABEL, sessionOccurrences, upcomingSessions } from "@/lib/courses";
import { COURSES, SESSIONS } from "@/lib/mock-data";
import { useTaskState } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { DataNotices } from "@/components/app-shell/notices";
import { TaskGroup } from "@/components/tasks/task-group";
import { EmptyState, TaskListSkeleton } from "@/components/tasks/states";
import { CourseLabel } from "@/components/courses/course-label";

function greeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Today dashboard: today first, then the week (DESIGN_RESEARCH §3). */
export function TodayView() {
  const state = useTaskState();
  const { openCreate, selectedTaskId, recentlyCompletedIds } = useUi();

  if (state.status !== "ready") {
    return (
      <PageFrame>
        <div className="h-20" aria-hidden />
        <TaskListSkeleton />
      </PageFrame>
    );
  }

  const now = new Date(state.now);
  // Tasks completed on this visit stay in their group (dimmed); counts use open tasks only.
  const g = groupTasks(state.tasks, now, recentlyCompletedIds);
  const overdueOpen = openCount(g.overdue);
  const next = upcomingSessions(SESSIONS, now, 2);
  const hasAnyTasks = state.tasks.length > 0;

  const status = [
    `${plural(openCount(g.today), "task")} due today`,
    overdueOpen > 0 ? `${overdueOpen} overdue` : null,
    next[0] && isSameDay(next[0].start, now) ? `next class at ${formatTime(next[0].start)}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <PageFrame
      hideRail={!!selectedTaskId}
      rail={
        <>
          <NextClasses items={next} now={now} />
          <WeekAtAGlance now={now} tasks={state.tasks} />
        </>
      }
    >
      <header>
        <h1 className="font-display text-3xl font-semibold tracking-tight lg:text-4xl">{formatLongDate(now)}</h1>
        <p className="mt-1 text-muted-foreground">
          {greeting(now.getHours())}. {status}.
        </p>
      </header>

      <DataNotices />

      {!hasAnyTasks ? (
        <EmptyState
          illustration
          title="No tasks yet"
          description="Add your first assignment, reading or revision session and CampusFlow will keep it in order."
          action={<AddButton onClick={() => openCreate()} />}
        />
      ) : (
        <>
          <TaskGroup
            title="Overdue"
            tone="danger"
            icon={<ExclamationCircleIcon className="size-5" aria-hidden />}
            tasks={g.overdue}
            count={overdueOpen}
            courses={COURSES}
            now={now}
          />
          <TaskGroup
            title="Due today"
            tasks={g.today}
            count={openCount(g.today)}
            courses={COURSES}
            now={now}
            emptyText={
              <span>
                Nothing else due today.{" "}
                <Link href="/tasks" className="font-medium text-foreground underline underline-offset-2">
                  Plan ahead from Tasks
                </Link>
                .
              </span>
            }
          />
          <div className={selectedTaskId ? undefined : "xl:hidden"}>
            <NextClasses items={next} now={now} />
          </div>
          <section aria-labelledby="this-week">
            <h2 id="this-week" className="mb-2 flex items-center gap-2 text-base font-semibold">
              This week <span className="font-normal text-muted-foreground tabular-nums">{openCount(g.thisWeek)}</span>
            </h2>
            {g.thisWeek.length === 0 ? (
              <p className="rounded-lg border border-dashed border-border bg-surface px-4 py-5 text-sm text-muted-foreground">
                Nothing due in the next seven days.
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {groupByDay(g.thisWeek).map(({ day, tasks }) => (
                  <TaskGroup key={day.getTime()} headingLevel={3} title={formatShortDate(day)} tasks={tasks} count={openCount(tasks)} courses={COURSES} now={now} />
                ))}
              </div>
            )}
          </section>
          <TaskGroup title="Completed today" tasks={g.completedToday} courses={COURSES} now={now} collapsible defaultOpen={false} />
        </>
      )}
    </PageFrame>
  );
}

function PageFrame({ children, rail, hideRail = false }: { children: React.ReactNode; rail?: React.ReactNode; hideRail?: boolean }) {
  return (
    <div className="mx-auto flex w-full max-w-[1120px] gap-8 px-4 py-6 md:px-8 md:py-8">
      <div className="flex min-w-0 flex-1 flex-col gap-6 lg:max-w-[720px]">{children}</div>
      {rail && !hideRail && <aside aria-label="Classes this week" className="hidden w-80 shrink-0 flex-col gap-6 xl:flex">{rail}</aside>}
    </div>
  );
}

function AddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary-hover"
    >
      <PlusIcon className="size-5" aria-hidden /> Add task
    </button>
  );
}

function NextClasses({ items, now }: { items: { session: ClassSession; start: Date; end: Date }[]; now: Date }) {
  return (
    <section aria-label="Next classes" className="rounded-lg border border-border bg-surface p-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-base font-semibold">Next class</h2>
        <Link href="/schedule" className="text-sm font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
          Week view
        </Link>
      </div>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">No classes in the next week.</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {items.map(({ session, start, end }) => {
            const course = courseById(COURSES, session.courseId);
            const live = start <= now && now < end;
            return (
              <li
                key={`${session.id}-${start.getTime()}`}
                data-course={course?.color}
                className="course-tint course-border rounded-md border-l-[3px] px-3 py-2 text-sm"
              >
                <p className="flex items-center justify-between gap-2 font-semibold">
                  <span>{course?.code}</span>
                  <span className="font-normal tabular-nums">
                    {live ? "Now · " : isSameDay(start, now) ? "" : `${formatShortDate(start)} · `}
                    {formatTime(start)}–{formatTime(end)}
                  </span>
                </p>
                <p>
                  {KIND_LABEL[session.kind]} · {session.location}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/** Compact Mon–Fri overview: classes per day and deadlines. */
function WeekAtAGlance({ now, tasks }: { now: Date; tasks: { due: string; completedAt: string | null }[] }) {
  const monday = startOfWeek(now);
  const occurrences = sessionOccurrences(SESSIONS, monday, 5);
  return (
    <section aria-labelledby="week-glance" className="rounded-lg border border-border bg-surface p-4">
      <h2 id="week-glance" className="text-base font-semibold">
        Week at a glance
      </h2>
      <ul className="mt-3 flex flex-col">
        {Array.from({ length: 5 }, (_, i) => {
          const day = addDays(monday, i);
          const classes = occurrences.filter((o) => isSameDay(o.start, day));
          const deadlines = tasks.filter((t) => !t.completedAt && isSameDay(new Date(t.due), day)).length;
          const today = isSameDay(day, now);
          return (
            <li key={i} className={cn("flex items-center gap-3 rounded-md px-2 py-2 text-sm", today && "bg-surface-muted font-semibold")}>
              <span className="w-12 shrink-0">{formatShortDate(day).split(" ")[0]}</span>
              <span className="flex flex-1 flex-wrap gap-x-2 gap-y-1">
                {classes.length === 0 && <span className="font-normal text-muted-foreground">No classes</span>}
                {classes.map((c) => (
                  <CourseLabel key={c.session.id} course={courseById(COURSES, c.session.courseId) as Course} />
                ))}
              </span>
              {deadlines > 0 && <span className="shrink-0 text-muted-foreground tabular-nums">{plural(deadlines, "deadline")}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
