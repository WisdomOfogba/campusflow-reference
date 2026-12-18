"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon, PlusIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";
import { isActive, PRIMARY_NAV, SETTINGS_NAV, type NavItem } from "@/lib/navigation";
import { useUi } from "@/components/app-shell/ui-context";
import { useOverdueCount } from "@/components/app-shell/use-overdue-count";

/**
 * Desktop navigation. 64 px icon rail at 768–1023 px; at ≥ 1024 px a 240 px sidebar
 * that collapses to the rail through an explicit toggle (DESIGN_RESEARCH §7).
 */
export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed: collapsed, toggleSidebar, openCreate } = useUi();
  const overdue = useOverdueCount();
  // Labels are visible only when the sidebar is expanded (≥ lg and not collapsed).
  const label = collapsed ? "sr-only" : "sr-only lg:not-sr-only";
  const tooltip = collapsed ? "" : "lg:hidden";

  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden w-16 flex-col border-r border-border bg-surface px-2 py-4 md:flex",
        !collapsed && "lg:w-60 lg:px-3",
      )}
    >
      <div className={cn("flex items-center gap-2 px-1", !collapsed && "lg:justify-between")}>
        <Link href="/" className="flex items-center gap-2 rounded-md">
          <Image src="/assets/logos/campusflow-mark.svg" alt="" width={36} height={36} className="size-9 shrink-0" />
          <span className={cn("font-display text-lg font-semibold", label)}>CampusFlow</span>
        </Link>
        <button
          type="button"
          onClick={toggleSidebar}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "hidden size-9 place-items-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground lg:grid",
            collapsed && "lg:absolute lg:-right-4 lg:top-5 lg:size-8 lg:border lg:border-border lg:bg-surface",
          )}
        >
          {collapsed ? <ChevronDoubleRightIcon className="size-5" aria-hidden /> : <ChevronDoubleLeftIcon className="size-5" aria-hidden />}
        </button>
      </div>

      <button
        type="button"
        onClick={() => openCreate()}
        className="group relative mt-6 flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-3 font-medium text-primary-foreground hover:bg-primary-hover"
      >
        <PlusIcon className="size-5 shrink-0" aria-hidden />
        <span className={label}>Add task</span>
        <Tooltip className={tooltip}>Add task</Tooltip>
      </button>

      <ul className="mt-6 flex flex-col gap-1">
        {PRIMARY_NAV.map((item) => (
          <li key={item.href}>
            <SidebarLink
              item={item}
              active={isActive(pathname, item.href)}
              labelClass={label}
              tooltipClass={tooltip}
              badge={item.href === "/tasks" ? overdue : 0}
              expanded={!collapsed}
            />
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <SidebarLink
          item={SETTINGS_NAV}
          active={isActive(pathname, SETTINGS_NAV.href)}
          labelClass={label}
          tooltipClass={tooltip}
          badge={0}
          expanded={!collapsed}
        />
      </div>
    </nav>
  );
}

function SidebarLink({
  item,
  active,
  labelClass,
  tooltipClass,
  badge,
  expanded,
}: {
  item: NavItem;
  active: boolean;
  labelClass: string;
  tooltipClass: string;
  badge: number;
  expanded: boolean;
}) {
  const Icon = active ? item.activeIcon : item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground",
        "hover:bg-surface-muted hover:text-foreground",
        "aria-[current=page]:bg-surface-muted aria-[current=page]:font-semibold aria-[current=page]:text-foreground",
      )}
    >
      <Icon className="size-6 shrink-0" aria-hidden />
      <span className={labelClass}>{item.label}</span>
      {badge > 0 && (
        <span
          className={cn(
            "absolute top-1 right-1 grid min-w-5 place-items-center rounded-full bg-danger-soft px-1.5 text-xs font-semibold text-danger tabular-nums",
            expanded && "lg:static lg:ml-auto",
          )}
        >
          {badge}
          <span className="sr-only"> overdue</span>
        </span>
      )}
      <Tooltip className={tooltipClass}>{item.label}</Tooltip>
    </Link>
  );
}

/** Visual label for rail mode (the accessible name comes from the sr-only label). */
function Tooltip({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-full z-40 ml-3 rounded-md bg-ink px-2 py-1 text-xs font-medium whitespace-nowrap text-ink-foreground opacity-0 shadow-overlay transition-opacity",
        "group-hover:opacity-100 group-focus-visible:opacity-100",
        className,
      )}
    >
      {children}
    </span>
  );
}
