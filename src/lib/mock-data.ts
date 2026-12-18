import type { ClassSession, Course, Task } from "@/types";
import { addDays, atTime, startOfDay } from "@/lib/dates";

/** Sample courses for a second-year science student. */
export const COURSES: Course[] = [
  { id: "chm201", code: "CHM 201", title: "Organic Chemistry I", color: 1, instructor: "Dr. Adebayo" },
  { id: "mth202", code: "MTH 202", title: "Linear Algebra", color: 2, instructor: "Prof. Okafor" },
  { id: "csc205", code: "CSC 205", title: "Data Structures", color: 3, instructor: "Dr. Mensah" },
  { id: "eng210", code: "ENG 210", title: "Academic Writing", color: 4, instructor: "Ms. Bello" },
  { id: "phy204", code: "PHY 204", title: "Electromagnetism", color: 5, instructor: "Dr. Ibrahim" },
];

/** Weekly timetable (Mon–Fri). */
export const SESSIONS: ClassSession[] = [
  { id: "s1", courseId: "chm201", weekday: 1, start: "09:00", end: "11:00", location: "Chem Lecture Theatre", kind: "lecture" },
  { id: "s2", courseId: "mth202", weekday: 1, start: "13:00", end: "14:00", location: "Maths 104", kind: "lecture" },
  { id: "s3", courseId: "csc205", weekday: 2, start: "10:00", end: "12:00", location: "Computer Lab B", kind: "lab" },
  { id: "s4", courseId: "eng210", weekday: 2, start: "14:00", end: "15:00", location: "Arts 2.12", kind: "tutorial" },
  { id: "s5", courseId: "phy204", weekday: 3, start: "08:00", end: "10:00", location: "Physics Hall", kind: "lecture" },
  { id: "s6", courseId: "chm201", weekday: 3, start: "14:00", end: "17:00", location: "Chem Lab 3", kind: "lab" },
  { id: "s7", courseId: "mth202", weekday: 4, start: "09:00", end: "10:00", location: "Maths 104", kind: "tutorial" },
  { id: "s8", courseId: "csc205", weekday: 4, start: "11:00", end: "13:00", location: "Engineering LT1", kind: "lecture" },
  { id: "s9", courseId: "phy204", weekday: 4, start: "15:00", end: "17:00", location: "Physics Lab 1", kind: "lab" },
  { id: "s10", courseId: "eng210", weekday: 5, start: "10:00", end: "11:00", location: "Arts 1.04", kind: "lecture" },
  { id: "s11", courseId: "mth202", weekday: 5, start: "12:00", end: "13:00", location: "Maths 104", kind: "lecture" },
  { id: "s12", courseId: "csc205", weekday: 5, start: "14:00", end: "15:00", location: "Computer Lab B", kind: "tutorial" },
];

/**
 * Sample tasks positioned relative to `now`, so the demo always has overdue,
 * today, this-week and later items. Pure: same `now` → same tasks.
 */
export function createSeedTasks(now: Date): Task[] {
  const today = startOfDay(now);
  const at = (dayOffset: number, time: string) => atTime(addDays(today, dayOffset), time).toISOString();
  const created = addDays(today, -7).toISOString();
  const base: Pick<Task, "notes" | "subtasks" | "completedAt" | "createdAt"> = { notes: "", subtasks: [], completedAt: null, createdAt: created };

  return [
    { ...base, id: "seed-1", title: "Essay outline: argument and three sources", courseId: "eng210", due: at(-1, "17:00"), priority: "high",
      notes: "Ms. Bello wants a thesis statement and one counter-argument.",
      subtasks: [ { id: "seed-1a", title: "Pick topic", done: true }, { id: "seed-1b", title: "Find three peer-reviewed sources", done: false }, { id: "seed-1c", title: "Draft thesis", done: false } ] },
    { ...base, id: "seed-2", title: "Problem set 6: eigenvalues", courseId: "mth202", due: at(-2, "09:00"), priority: "medium" },
    { ...base, id: "seed-3", title: "Lab report draft: recrystallisation of acetanilide", courseId: "chm201", due: at(0, "23:59"), priority: "high",
      notes: "Include melting-point range and percentage recovery. Template on the course page.",
      subtasks: [ { id: "seed-3a", title: "Results table", done: true }, { id: "seed-3b", title: "Discussion", done: true }, { id: "seed-3c", title: "Error analysis", done: false }, { id: "seed-3d", title: "References", done: false }, { id: "seed-3e", title: "Proofread", done: false } ] },
    { ...base, id: "seed-4", title: "Read chapter 4: Gauss's law", courseId: "phy204", due: at(0, "20:00"), priority: "low" },
    { ...base, id: "seed-5", title: "Implement a binary search tree with insert, delete and in-order traversal for the lab checkpoint", courseId: "csc205", due: at(1, "10:00"), priority: "high",
      subtasks: [ { id: "seed-5a", title: "Insert", done: true }, { id: "seed-5b", title: "Delete", done: false }, { id: "seed-5c", title: "Traversal tests", done: false } ] },
    { ...base, id: "seed-6", title: "Book a study room for the group project", courseId: null, due: at(1, "18:00"), priority: "low" },
    { ...base, id: "seed-7", title: "Quiz 3 revision: stereochemistry", courseId: "chm201", due: at(2, "09:00"), priority: "medium" },
    { ...base, id: "seed-8", title: "Peer review a classmate's draft", courseId: "eng210", due: at(3, "12:00"), priority: "medium" },
    { ...base, id: "seed-9", title: "Physics lab pre-reading: RC circuits", courseId: "phy204", due: at(4, "15:00"), priority: "medium" },
    { ...base, id: "seed-10", title: "Problem set 7: diagonalisation", courseId: "mth202", due: at(6, "09:00"), priority: "medium" },
    { ...base, id: "seed-11", title: "Midterm revision plan", courseId: null, due: at(9, "20:00"), priority: "high",
      subtasks: [ { id: "seed-11a", title: "List topics per course", done: false }, { id: "seed-11b", title: "Block revision slots", done: false } ] },
    { ...base, id: "seed-12", title: "Data structures project proposal", courseId: "csc205", due: at(13, "23:59"), priority: "medium" },
    { ...base, id: "seed-13", title: "Submit attendance form", courseId: "eng210", due: at(-1, "12:00"), priority: "low", completedAt: at(-1, "10:30") },
    { ...base, id: "seed-14", title: "Watch lecture recording: nucleophilic substitution", courseId: "chm201", due: at(0, "12:00"), priority: "low", completedAt: atTime(today, "08:15").toISOString() },
  ];
}
