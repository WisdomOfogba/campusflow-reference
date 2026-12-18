"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Cog6ToothIcon, PlusIcon } from "@heroicons/react/24/outline";
import { isActive, PRIMARY_NAV } from "@/lib/navigation";
import { useUi } from "@/components/app-shell/ui-context";

/** Mobile header (< 768 px): logo and Settings. */
export function MobileTopBar() {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:hidden">
      <Link href="/" className="rounded-md" aria-label="CampusFlow, go to Today">
        <Image src="/assets/logos/campusflow-logo.svg" alt="" width={334} height={64} className="h-7 w-auto dark:hidden" />
        <Image src="/assets/logos/campusflow-logo-dark.svg" alt="" width={334} height={64} className="hidden h-7 w-auto dark:block" />
      </Link>
      <Link
        href="/settings"
        aria-label="Settings"
        className="grid size-11 place-items-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground"
      >
        <Cog6ToothIcon className="size-6" aria-hidden />
      </Link>
    </header>
  );
}

/**
 * Docked bottom navigation (< 768 px): four labelled destinations. The active pill
 * moves between items (one layout animation, disabled with reduced motion).
 */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-16 grid-cols-4 px-1">
        {PRIMARY_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = active ? item.activeIcon : item.icon;
          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium text-muted-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
              >
                {active && (
                  <motion.span
                    layoutId="bottom-nav-pill"
                    aria-hidden
                    className="absolute inset-x-1.5 inset-y-1.5 rounded-xl bg-surface-muted"
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <Icon className="relative size-6" aria-hidden />
                <span className="relative">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Thumb-reachable primary action on mobile. */
export function AddTaskFab() {
  const { openCreate } = useUi();
  return (
    <button
      type="button"
      onClick={() => openCreate()}
      aria-label="Add task"
      className="fixed right-4 bottom-[calc(4rem+env(safe-area-inset-bottom)+1rem)] z-30 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-raised hover:bg-primary-hover md:hidden"
    >
      <PlusIcon className="size-6" aria-hidden />
    </button>
  );
}
