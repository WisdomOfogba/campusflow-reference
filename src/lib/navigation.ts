import type { ComponentType, SVGProps } from "react";
import {
  AcademicCapIcon as AcademicCapOutline,
  CalendarDaysIcon as CalendarOutline,
  CheckCircleIcon as CheckCircleOutline,
  Cog6ToothIcon as CogOutline,
  HomeIcon as HomeOutline,
} from "@heroicons/react/24/outline";
import {
  AcademicCapIcon as AcademicCapSolid,
  CalendarDaysIcon as CalendarSolid,
  CheckCircleIcon as CheckCircleSolid,
  Cog6ToothIcon as CogSolid,
  HomeIcon as HomeSolid,
} from "@heroicons/react/24/solid";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export type NavItem = {
  href: "/" | "/tasks" | "/schedule" | "/courses" | "/settings";
  label: string;
  icon: Icon;
  activeIcon: Icon;
};

/** The four primary destinations: single source for sidebar, rail and bottom bar. */
export const PRIMARY_NAV: NavItem[] = [
  { href: "/", label: "Today", icon: HomeOutline, activeIcon: HomeSolid },
  { href: "/tasks", label: "Tasks", icon: CheckCircleOutline, activeIcon: CheckCircleSolid },
  { href: "/schedule", label: "Schedule", icon: CalendarOutline, activeIcon: CalendarSolid },
  { href: "/courses", label: "Courses", icon: AcademicCapOutline, activeIcon: AcademicCapSolid },
];

export const SETTINGS_NAV: NavItem = { href: "/settings", label: "Settings", icon: CogOutline, activeIcon: CogSolid };

export function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
