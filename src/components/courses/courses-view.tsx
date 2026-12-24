"use client";

import { PlusIcon } from "@heroicons/react/20/solid";
import { formatShortDate, formatTime, formatWeekdayShort, isSameDay } from "@/lib/dates";
import { KIND_LABEL, upcomingSessions } from "@/lib/courses";
import { groupTasks, isDone, openCount } from "@/lib/tasks";
import { COURSES, SESSIONS } from "@/lib/mock-data";
import { useTaskState } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { TaskGroup } from "@/components/tasks/task-group";
import { TaskListSkeleton } from "@/components/tasks/states";


export function CoursesView() {
  const state = useTaskState();
  const { openCreate, recentlyCompletedIds } = useUi();

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col gap-8 px-4 py-6 md:px-8 md:py-8">
      <header>
        <h1 className="font-display text-2xl font-semibold">Courses</h1>
        <p className="mt-1 text-muted-foreground">Your timetable and open work, course by course.</p>
      </header>
      {state.status !== "ready" ? (
        <TaskListSkeleton groups={3} rows={2} />
      ) : (
        <>
          {COURSES.map((course) => {
            const now = new Date(state.now);
            const open = state.tasks.filter((t) => t.courseId === course.id && (!isDone(t) || recentlyCompletedIds.has(t.id)));
            const g = groupTasks(open, now, recentlyCompletedIds);
            const shown = [...g.overdue, ...g.today, ...g.thisWeek, ...g.later];
            const next = upcomingSessions(SESSIONS.filter((s) => s.courseId === course.id), now, 1)[0];
            const weekly = SESSIONS.filter((s) => s.courseId === course.id);
            return (
              <section key={course.id} aria-labelledby={`course-${course.id}`} data-course={course.color} className="course-border border-l-[3px] pl-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 id={`course-${course.id}`} className="text-lg font-semibold">
                      {course.code} <span className="font-normal text-muted-foreground">· {course.title}</span>
                    </h2>
                    {course.instructor && <p className="text-sm text-muted-foreground">{course.instructor}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => openCreate(course.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 text-sm font-medium hover:bg-surface-muted"
                  >
                    <PlusIcon className="size-4" aria-hidden /> Add task
                    <span className="sr-only"> to {course.code}</span>
                  </button>
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  {weekly.map((s) => (
                    <li key={s.id} className="tabular-nums">
                      {formatWeekdayShort(new Date(2024, 0, s.weekday))} {s.start}–{s.end} · {KIND_LABEL[s.kind]} · {s.location}
                    </li>
                  ))}
                </ul>
                {next && (
                  <p className="mt-2 text-sm">
                    <span className="font-medium">Next:</span>{" "}
                    {isSameDay(next.start, now) ? "Today" : formatShortDate(next.start)} at {formatTime(next.start)}, {next.session.location}
                  </p>
                )}
                <div className="mt-4">
                  <TaskGroup
                    headingLevel={3}
                    title="Open tasks"
                    srLabelSuffix={`for ${course.code}`}
                    tasks={shown}
                    count={openCount(shown)}
                    courses={COURSES}
                    now={now}
                    showCourse={false}
                    emptyText="No open tasks for this course."
                  />
                </div>
              </section>
            );
          })}
          <NoCourseTasks />
        </>
      )}
    </div>
  );
}

function NoCourseTasks() {
  const state = useTaskState();
  const { recentlyCompletedIds } = useUi();
  if (state.status !== "ready") return null;
  const now = new Date(state.now);
  const tasks = state.tasks.filter((t) => t.courseId === null && (!isDone(t) || recentlyCompletedIds.has(t.id)));
  if (tasks.length === 0) return null;
  const g = groupTasks(tasks, now, recentlyCompletedIds);
  const shown = [...g.overdue, ...g.today, ...g.thisWeek, ...g.later];
  return <TaskGroup title="Not linked to a course" tasks={shown} count={openCount(shown)} courses={COURSES} now={now} showCourse={false} />;
}

