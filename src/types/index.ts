/** Course colour slot, mapped to --cf-course-1 … --cf-course-8. */
export type CourseColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type Course = {
  id: string;
  /** Short code shown everywhere, e.g. "CHM 201". */
  code: string;
  title: string;
  color: CourseColor;
  instructor?: string;
};

/** ISO weekday: Monday = 1 … Sunday = 7. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ClassSession = {
  id: string;
  courseId: string;
  weekday: Weekday;
  /** "HH:MM", 24-hour. */
  start: string;
  end: string;
  location: string;
  kind: "lecture" | "lab" | "tutorial";
};

export type Priority = "low" | "medium" | "high";

export type Subtask = {
  id: string;
  title: string;
  done: boolean;
};

export type Task = {
  id: string;
  title: string;
  courseId: string | null;
  /** ISO 8601 date-time of the deadline. */
  due: string;
  priority: Priority;
  notes: string;
  subtasks: Subtask[];
  /** ISO date-time when completed, or null while open. */
  completedAt: string | null;
  createdAt: string;
};

export type TaskStatusFilter = "all" | "open" | "done";
export type TaskSort = "due-asc" | "due-desc" | "priority";

export type TaskFilters = {
  courseId: string | "all";
  status: TaskStatusFilter;
  priority: Priority | "all";
  sort: TaskSort;
};

/** Fields a user can edit through the task form. */
export type TaskDraft = Pick<Task, "title" | "courseId" | "due" | "priority" | "notes">;
