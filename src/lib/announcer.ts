/**
 * Tiny global store for status messages. The shell renders them in a polite
 * live region and as a short-lived visual toast.
 */
export type Announcement = { id: number; message: string };

let current: Announcement | null = null;
let counter = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function announce(message: string) {
  counter += 1;
  current = { id: counter, message };
  emit();
  clearTimeout(timer);
  timer = setTimeout(() => {
    current = null;
    emit();
  }, 4000);
}

export function subscribeAnnouncements(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getAnnouncement = () => current;
export const getServerAnnouncement = () => null;
