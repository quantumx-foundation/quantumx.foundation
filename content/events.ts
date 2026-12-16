/**
 * Events section content. The events themselves are managed in the QuantumX
 * admin portal and read from quantumx.community at build time (see
 * lib/community.ts). content/events.json holds the headings, plus a "View
 * details" link for any event that has its own page, keyed by its
 * registration link.
 */

import data from './events.json';

export type Event = {
  title: string;
  date: string;
  displayDate: string;
  location: string;
  thumbnail: string;
  registerUrl: string;
  /** Optional event page, shown as a "View details" link next to Register. */
  detailsUrl?: string;
};

export const eventsContent = data as { heading: string; subheading: string; detailsUrls: Record<string, string> };

/** Whether an event's date is today or in the future. */
export function isUpcoming(dateStr: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateStr + 'T00:00:00');
  return eventDate >= today;
}

/**
 * Full list for the dedicated events page:
 * upcoming first (soonest → latest), then past (most-recent → oldest).
 * Sorted again in the browser, so an event that has passed since the last
 * build moves down on its own.
 */
export function sortedEvents(events: Event[]): Event[] {
  return [...events].sort((a, b) => {
    const aUp = isUpcoming(a.date);
    const bUp = isUpcoming(b.date);
    if (aUp !== bUp) return aUp ? -1 : 1;
    const aTime = new Date(a.date).getTime();
    const bTime = new Date(b.date).getTime();
    return aUp ? aTime - bTime : bTime - aTime;
  });
}

/** Landing preview: the `n` events with the latest dates, newest first. */
export function recentEvents(events: Event[], n = 3): Event[] {
  return [...events]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, n);
}
