/**
 * quantumx.community's events and speakers feeds, and how this site shows
 * them. Used at build time (lib/community.ts) and again in the browser
 * (lib/use-live.ts), so a change in the admin portal shows here without a
 * rebuild.
 */

import { eventsContent, type Event } from './events';
import { speakersContent, type Speaker } from './speakers';

export const COMMUNITY_API = 'https://quantumx.community';

export type FeedEvent = {
  title: string;
  date: string;
  displayDate: string;
  venue: string;
  city: string;
  country: string | null;
  image: string | null;
  url: string | null;
};

export type FeedSpeaker = { name: string; title: string; image: string };

/** Shown when an event has no image yet. */
const FALLBACK_THUMBNAIL = '/images/brand/og-cover.png';

function location(e: FeedEvent): string {
  if (e.country === 'online') return 'Online';
  if (!e.venue || !e.city || e.venue.includes(e.city)) return e.venue || e.city;
  return `${e.venue}, ${e.city}`;
}

export function toEvents({ events }: { events: FeedEvent[] }): Event[] {
  return events.map((e) => ({
    title: e.title,
    date: e.date,
    displayDate: e.displayDate,
    location: location(e),
    thumbnail: e.image ?? FALLBACK_THUMBNAIL,
    registerUrl: e.url ?? '',
    detailsUrl: (e.url && eventsContent.detailsUrls[e.url]) || undefined,
  }));
}

/** The speaker wall, in the admin portal's order, with links kept in speakers.json. */
export function toSpeakers({ speakers }: { speakers: FeedSpeaker[] }): Speaker[] {
  return speakers.map((s) => ({ name: s.name, title: s.title, photo: s.image, ...speakersContent.extras[s.name] }));
}
