import type { Course } from "@/types";

/** Course colour dot + code. Colour is never the only signal: the code is always shown. */
export function CourseLabel({ course }: { course: Course | undefined }) {
  if (!course) return <span>No course</span>;
  return (
    <span className="inline-flex items-center gap-1.5" data-course={course.color}>
      <span className="course-dot size-2.5 shrink-0 rounded-full" aria-hidden />
      <span>{course.code}</span>
    </span>
  );
}
