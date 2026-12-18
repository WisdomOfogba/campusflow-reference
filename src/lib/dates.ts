import type { Weekday } from "@/types";

/** One locale for every formatter so server and client agree. */
export const LOCALE = "en-GB";

const DAY_MS = 24 * 60 * 60 * 1000;

export function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Whole calendar days from `from` to `to` (negative if `to` is earlier). */
export function dayDiff(from: Date, to: Date): number {
  return Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / DAY_MS);
}

/** ISO weekday, Monday = 1 … Sunday = 7. */
export function isoWeekday(date: Date): Weekday {
  const js = date.getDay();
  return (js === 0 ? 7 : js) as Weekday;
}

/** Monday 00:00 of the week containing `date`. */
export function startOfWeek(date: Date): Date {
  return addDays(startOfDay(date), 1 - isoWeekday(date));
}

/** "HH:MM" → minutes since midnight. */
export function minutesOf(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function minutesSinceMidnight(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}

/** Combine a calendar day with an "HH:MM" time. */
export function atTime(day: Date, hhmm: string): Date {
  const d = startOfDay(day);
  d.setMinutes(minutesOf(hhmm));
  return d;
}

const timeFmt = new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit", hour12: false });
const weekdayShortFmt = new Intl.DateTimeFormat(LOCALE, { weekday: "short" });
const weekdayLongFmt = new Intl.DateTimeFormat(LOCALE, { weekday: "long" });
const dayMonthFmt = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" });
const longDateFmt = new Intl.DateTimeFormat(LOCALE, { weekday: "long", day: "numeric", month: "long" });

export const formatTime = (d: Date) => timeFmt.format(d);
export const formatWeekdayShort = (d: Date) => weekdayShortFmt.format(d);
export const formatWeekdayLong = (d: Date) => weekdayLongFmt.format(d);
export const formatDayMonth = (d: Date) => dayMonthFmt.format(d);
/** "Wednesday 18 December" */
export const formatLongDate = (d: Date) => longDateFmt.format(d).replace(",", "");
/** "Thu 18 Dec" */
export const formatShortDate = (d: Date) => `${formatWeekdayShort(d)} ${formatDayMonth(d)}`;

/** "16 – 20 Dec" style label for a Monday-based week. */
export function formatWeekRange(weekStart: Date, days: number): string {
  const end = addDays(weekStart, days - 1);
  const sameMonth = weekStart.getMonth() === end.getMonth();
  const startLabel = sameMonth ? String(weekStart.getDate()) : formatDayMonth(weekStart);
  return `${startLabel} – ${formatDayMonth(end)}`;
}

/**
 * Human due label relative to `now`:
 * "Today · 23:59", "Tomorrow · 09:00", "Yesterday · 17:00", "Thu · 14:00" (within a week), "18 Dec".
 */
export function formatDue(due: Date, now: Date): string {
  const diff = dayDiff(now, due);
  const time = formatTime(due);
  if (diff === 0) return `Today · ${time}`;
  if (diff === 1) return `Tomorrow · ${time}`;
  if (diff === -1) return `Yesterday · ${time}`;
  if (diff > 1 && diff < 7) return `${formatWeekdayShort(due)} · ${time}`;
  return formatDayMonth(due);
}

/** Full, unambiguous date-time for detail views and accessible labels. */
export function formatDueLong(due: Date): string {
  return `${formatLongDate(due)} at ${formatTime(due)}`;
}

/** Value for <input type="datetime-local"> in local time. */
export function toDateTimeLocalValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
