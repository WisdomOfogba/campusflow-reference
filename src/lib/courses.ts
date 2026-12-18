import type { ClassSession, Course } from "@/types";
import { atTime, addDays, isoWeekday, startOfDay, minutesOf } from "@/lib/dates";

export function courseById(courses: Course[], id: string | null | undefined): Course | undefined {
  return id ? courses.find((c) => c.id === id) : undefined;
}

/** Concrete date-time occurrences of weekly sessions within [from, from + days). */
export function sessionOccurrences(sessions: ClassSession[], from: Date, days: number) {
  const out: { session: ClassSession; start: Date; end: Date }[] = [];
  for (let i = 0; i < days; i++) {
    const day = addDays(startOfDay(from), i);
    for (const s of sessions) {
      if (s.weekday === isoWeekday(day)) out.push({ session: s, start: atTime(day, s.start), end: atTime(day, s.end) });
    }
  }
  return out.sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** The next `count` sessions that end after `now`. */
export function upcomingSessions(sessions: ClassSession[], now: Date, count: number) {
  return sessionOccurrences(sessions, now, 8)
    .filter((o) => o.end.getTime() > now.getTime())
    .slice(0, count);
}

export const sessionMinutes = (s: ClassSession) => minutesOf(s.end) - minutesOf(s.start);

export const KIND_LABEL: Record<ClassSession["kind"], string> = { lecture: "Lecture", lab: "Lab", tutorial: "Tutorial" };
