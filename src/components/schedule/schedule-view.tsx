"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import type { Task } from "@/types";
import { cn } from "@/lib/utils";
import {
  addDays,
  formatDayMonth,
  formatTime,
  formatWeekRange,
  formatWeekdayShort,
  isSameDay,
  minutesSinceMidnight,
  startOfWeek,
} from "@/lib/dates";
import { courseById, KIND_LABEL, sessionOccurrences } from "@/lib/courses";
import { isDone } from "@/lib/tasks";
import { COURSES, SESSIONS } from "@/lib/mock-data";
import { useTaskState } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { CourseLabel } from "@/components/courses/course-label";

const START_HOUR = 8;
const END_HOUR = 18;
const HOUR_PX = 56;

/** Week grid at ≥ 768 px, day agenda below (DESIGN_RESEARCH §6). */
export function ScheduleView() {
  const state = useTaskState();
  const { recentlyCompletedIds } = useUi();
  const [weekOffset, setWeekOffset] = useState(0);
  const [showWeekend, setShowWeekend] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  if (state.status !== "ready") {
    return (
      <Frame>
        <div className="h-[480px] animate-pulse rounded-lg border border-border bg-surface motion-reduce:animate-none" aria-busy="true">
          <span className="sr-only">Loading schedule…</span>
        </div>
      </Frame>
    );
  }

  const now = new Date(state.now);
  const monday = addDays(startOfWeek(now), weekOffset * 7);
  const dayCount = showWeekend ? 7 : 5;
  const days = Array.from({ length: dayCount }, (_, i) => addDays(monday, i));
  // Open deadlines, plus any completed on this visit (shown dimmed until the user leaves).
  const deadlines = state.tasks.filter((t) => !isDone(t) || recentlyCompletedIds.has(t.id));
  // Mobile agenda: today if in view, otherwise Monday of the shown week.
  const todayIndex = days.findIndex((d) => isSameDay(d, now));
  const agendaIndex = selectedDay ?? (todayIndex >= 0 ? todayIndex : 0);

  return (
    <Frame>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => { setWeekOffset((w) => w - 1); setSelectedDay(null); }} aria-label="Previous week" className="grid size-11 place-items-center rounded-md border border-border-strong bg-surface hover:bg-surface-muted">
            <ChevronLeftIcon className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => { setWeekOffset(0); setSelectedDay(null); }} disabled={weekOffset === 0} className="h-11 rounded-md border border-border-strong bg-surface px-3 text-sm font-medium hover:bg-surface-muted disabled:opacity-50">
            This week
          </button>
          <button type="button" onClick={() => { setWeekOffset((w) => w + 1); setSelectedDay(null); }} aria-label="Next week" className="grid size-11 place-items-center rounded-md border border-border-strong bg-surface hover:bg-surface-muted">
            <ChevronRightIcon className="size-5" aria-hidden />
          </button>
          <p className="ml-2 font-semibold tabular-nums" aria-live="polite">
            {formatWeekRange(monday, dayCount)}
          </p>
        </div>
        <label className="hidden min-h-11 cursor-pointer items-center gap-2 text-sm md:flex">
          <input type="checkbox" checked={showWeekend} onChange={(e) => setShowWeekend(e.target.checked)} className="size-4 accent-[var(--cf-primary)]" />
          Show weekend
        </label>
      </div>

      <WeekGrid days={days} now={now} tasks={deadlines} />
      <DayAgenda days={Array.from({ length: 7 }, (_, i) => addDays(monday, i))} index={agendaIndex} onSelect={setSelectedDay} now={now} tasks={deadlines} />
    </Frame>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-4 py-6 md:px-8 md:py-8">
      <header>
        <h1 className="font-display text-2xl font-semibold">Schedule</h1>
        <p className="mt-1 text-muted-foreground">Classes and deadlines for the week.</p>
      </header>
      {children}
    </div>
  );
}

function WeekGrid({ days, now, tasks }: { days: Date[]; now: Date; tasks: Task[] }) {
  const { openTask } = useUi();
  const occurrences = sessionOccurrences(SESSIONS, days[0], days.length);
  const hours = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i);
  const top = (minutes: number) => ((minutes - START_HOUR * 60) / 60) * HOUR_PX;
  const inRange = (m: number) => m >= START_HOUR * 60 && m <= END_HOUR * 60;

  return (
    <div className="hidden overflow-x-auto rounded-lg border border-border bg-surface md:block">
      <div className="grid min-w-[640px]" style={{ gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0, 1fr))` }}>
        {/* Header row */}
        <div className="border-b border-border" />
        {days.map((day) => {
          const today = isSameDay(day, now);
          const outside = tasks.filter((t) => {
            const d = new Date(t.due);
            return isSameDay(d, day) && !inRange(minutesSinceMidnight(d));
          });
          return (
            <div key={day.getTime()} className="border-b border-l border-border px-2 py-2">
              <p className={cn("text-sm font-semibold", today && "text-foreground")}>
                {formatWeekdayShort(day)}{" "}
                <span className={cn("tabular-nums", today ? "rounded-sm bg-primary px-1.5 text-primary-foreground" : "font-normal text-muted-foreground")}>
                  {day.getDate()}
                </span>
                {today && <span className="sr-only"> (today)</span>}
              </p>
              {outside.map((t) => (
                <DeadlineChip key={t.id} task={t} onOpen={() => openTask(t.id)} />
              ))}
            </div>
          );
        })}

        {/* Time gutter */}
        <div className="relative" style={{ height: hours.length * HOUR_PX }}>
          {hours.map((h) => (
            <span key={h} className="absolute right-2 -translate-y-1/2 text-xs text-muted-foreground tabular-nums" style={{ top: (h - START_HOUR) * HOUR_PX }}>
              {h > START_HOUR ? `${String(h).padStart(2, "0")}:00` : ""}
            </span>
          ))}
        </div>

        {days.map((day) => {
          const dayOcc = occurrences.filter((o) => isSameDay(o.start, day));
          const dayDeadlines = tasks.filter((t) => {
            const d = new Date(t.due);
            return isSameDay(d, day) && inRange(minutesSinceMidnight(d));
          });
          const nowMin = minutesSinceMidnight(now);
          const showNow = isSameDay(day, now) && inRange(nowMin);
          return (
            <div key={day.getTime()} className="relative border-l border-border" style={{ height: hours.length * HOUR_PX }}>
              {hours.slice(1).map((h) => (
                <div key={h} aria-hidden className="absolute inset-x-0 border-t border-border/70" style={{ top: (h - START_HOUR) * HOUR_PX }} />
              ))}
              <ul aria-label={`Classes on ${formatWeekdayShort(day)} ${formatDayMonth(day)}`}>
                {dayOcc.map(({ session, start, end }) => {
                  const course = courseById(COURSES, session.courseId);
                  const t = top(minutesSinceMidnight(start));
                  const h = top(minutesSinceMidnight(end)) - t;
                  return (
                    <li
                      key={session.id}
                      data-course={course?.color}
                      className="course-tint course-border absolute inset-x-1 overflow-hidden rounded-md border-l-[3px] px-2 py-1 text-xs"
                      style={{ top: t + 1, height: h - 2 }}
                    >
                      <p className="font-semibold">{course?.code}</p>
                      <p className="tabular-nums">
                        {formatTime(start)}–{formatTime(end)}
                      </p>
                      {h > 60 && (
                        <p className="truncate">
                          {KIND_LABEL[session.kind]} · {session.location}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
              {dayDeadlines.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => openTask(task.id)}
                  className={cn(
                    "absolute inset-x-1 z-10 flex -translate-y-1/2 items-center gap-1.5 rounded-sm border border-border-strong bg-surface-raised px-1.5 py-0.5 text-left text-xs font-medium shadow-raised transition-opacity delay-200 duration-500 hover:bg-surface-muted",
                    isDone(task) && "opacity-60",
                  )}
                  style={{ top: top(minutesSinceMidnight(new Date(task.due))) }}
                >
                  <span className="size-2 shrink-0 rounded-full bg-highlight ring-1 ring-on-highlight/40" aria-hidden />
                  <span className="truncate">
                    <span className="sr-only">{isDone(task) ? "Completed deadline: " : "Deadline: "}</span>
                    <span className="cf-strike" data-done={isDone(task)}>
                      {task.title}
                    </span>
                  </span>
                </button>
              ))}
              {showNow && (
                <div aria-hidden className="pointer-events-none absolute inset-x-0 z-20 h-0.5 bg-primary" style={{ top: top(nowMin) }}>
                  <span className="absolute -top-1 -left-1 size-2.5 rounded-full bg-highlight ring-2 ring-primary" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DeadlineChip({ task, onOpen }: { task: Task; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "mt-1 flex w-full items-center gap-1.5 rounded-sm border border-border-strong bg-surface-raised px-1.5 py-0.5 text-left text-xs font-medium transition-opacity delay-200 duration-500 hover:bg-surface-muted",
        isDone(task) && "opacity-60",
      )}
    >
      <span className="size-2 shrink-0 rounded-full bg-highlight ring-1 ring-on-highlight/40" aria-hidden />
      <span className="truncate">
        <span className="sr-only">{isDone(task) ? "Completed deadline: " : "Deadline: "}</span>
        <span className="cf-strike" data-done={isDone(task)}>
          {formatTime(new Date(task.due))} {task.title}
        </span>
      </span>
    </button>
  );
}

/** Mobile: 7-day strip + agenda for the selected day. */
function DayAgenda({
  days,
  index,
  onSelect,
  now,
  tasks,
}: {
  days: Date[];
  index: number;
  onSelect: (i: number) => void;
  now: Date;
  tasks: Task[];
}) {
  const { openTask } = useUi();
  const day = days[index];
  const classes = sessionOccurrences(SESSIONS, day, 1);
  const dayTasks = tasks.filter((t) => isSameDay(new Date(t.due), day));
  const items = [
    ...classes.map((c) => ({ kind: "class" as const, at: c.start, c })),
    ...dayTasks.map((t) => ({ kind: "task" as const, at: new Date(t.due), t })),
  ].sort((a, b) => a.at.getTime() - b.at.getTime());

  return (
    <div className="flex flex-col gap-4 md:hidden">
      <div role="group" aria-label="Choose a day" className="grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          const hasDeadline = tasks.some((t) => isSameDay(new Date(t.due), d));
          const today = isSameDay(d, now);
          return (
            <button
              key={d.getTime()}
              type="button"
              aria-pressed={i === index}
              onClick={() => onSelect(i)}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center rounded-md border text-xs",
                i === index ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface",
              )}
            >
              <span>{formatWeekdayShort(d)}</span>
              <span className={cn("text-base font-semibold tabular-nums", today && i !== index && "underline underline-offset-4")}>{d.getDate()}</span>
              <span className="sr-only">
                {` ${formatDayMonth(d).split(" ")[1]}`}
                {today ? ", today" : ""}
                {hasDeadline ? ", has deadlines" : ""}
              </span>
              <span className={cn("mt-0.5 size-1.5 rounded-full", hasDeadline ? "bg-highlight ring-1 ring-on-highlight/40" : "bg-transparent")} aria-hidden />
            </button>
          );
        })}
      </div>
      <h2 className="text-base font-semibold">
        {formatWeekdayShort(day)} {formatDayMonth(day)}
      </h2>
      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border bg-surface px-4 py-5 text-sm text-muted-foreground">No classes or deadlines on this day.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {items.map((item) =>
            item.kind === "class" ? (
              <li
                key={item.c.session.id}
                data-course={courseById(COURSES, item.c.session.courseId)?.color}
                className="course-tint course-border flex gap-3 rounded-md border-l-[3px] px-3 py-2.5 text-sm"
              >
                <span className="w-24 shrink-0 font-medium tabular-nums">
                  {formatTime(item.c.start)}–{formatTime(item.c.end)}
                </span>
                <span>
                  <span className="font-semibold">{courseById(COURSES, item.c.session.courseId)?.code}</span>
                  <span className="block">
                    {KIND_LABEL[item.c.session.kind]} · {item.c.session.location}
                  </span>
                </span>
              </li>
            ) : (
              <li key={item.t.id}>
                <button
                  type="button"
                  onClick={() => openTask(item.t.id)}
                  className={cn(
                    "flex w-full gap-3 rounded-md border border-border-strong bg-surface px-3 py-2.5 text-left text-sm transition-opacity delay-200 duration-500 hover:bg-surface-muted",
                    isDone(item.t) && "opacity-60",
                  )}
                >
                  <span className="w-24 shrink-0 font-medium tabular-nums">Due {formatTime(item.at)}</span>
                  <span className="min-w-0">
                    <span className="block font-semibold break-words">
                      {isDone(item.t) && <span className="sr-only">Completed: </span>}
                      <span className="cf-strike" data-done={isDone(item.t)}>
                        {item.t.title}
                      </span>
                    </span>
                    <CourseLabel course={courseById(COURSES, item.t.courseId)} />
                  </span>
                </button>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  );
}
