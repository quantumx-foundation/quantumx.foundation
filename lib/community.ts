/**
 * Events and speakers come from quantumx.community, which reads them from the
 * QuantumX admin portal. This site is a static export, so they are read once
 * per build; the admin portal starts a Netlify build after each change. A
 * failed read fails the build, and Netlify keeps the last good deploy live.
 *
 * Read with node:https rather than fetch: Next caches fetch between builds and
 * treats an uncached fetch as a page that renders per visit, which a static
 * export can't have. Only server components import this file.
 */

import { get } from 'node:https';
import { eventsContent, type Event } from '@/content/events';
import { speakersContent, type Speaker } from '@/content/speakers';

const ORIGIN = (process.env.COMMUNITY_API_ORIGIN || 'https://quantumx.community').replace(/\/$/, '');

const reads = new Map<string, Promise<unknown>>();

/** One read per path per build, however many pages ask. */
function read<T>(path: string): Promise<T> {
  if (!reads.has(path)) {
    reads.set(
      path,
      new Promise((resolve, reject) => {
        const url = `${ORIGIN}${path}`;
        const request = (url.startsWith('http:') ? require('node:http').get : get)(url, { timeout: 20_000 }, (response: import('node:http').IncomingMessage) => {
          if (response.statusCode !== 200) {
            response.resume();
            return reject(new Error(`${url} answered ${response.statusCode}`));
          }
          let body = '';
          response.setEncoding('utf8');
          response.on('data', (chunk: string) => (body += chunk));
          response.on('end', () => {
            try {
              resolve(JSON.parse(body));
            } catch (error) {
              reject(error);
            }
          });
        });
        request.on('timeout', () => request.destroy(new Error(`${url} timed out`)));
        request.on('error', reject);
      }),
    );
  }
  return reads.get(path) as Promise<T>;
}

type CommunityEvent = {
  title: string;
  date: string;
  displayDate: string;
  venue: string;
  city: string;
  country: string | null;
  image: string | null;
  url: string | null;
};

/** Shown when an event has no image yet. */
const FALLBACK_THUMBNAIL = '/images/brand/og-cover.png';

function location(e: CommunityEvent): string {
  if (e.country === 'online') return 'Online';
  if (!e.venue || !e.city || e.venue.includes(e.city)) return e.venue || e.city;
  return `${e.venue}, ${e.city}`;
}

/** Every listed event, upcoming soonest first, then past most recent first. */
export async function loadEvents(): Promise<Event[]> {
  const { events } = await read<{ events: CommunityEvent[] }>('/api/events');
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
export async function loadSpeakers(): Promise<Speaker[]> {
  const { speakers } = await read<{ speakers: { name: string; title: string; image: string }[] }>('/api/speakers');
  return speakers.map((s) => ({ name: s.name, title: s.title, photo: s.image, ...speakersContent.extras[s.name] }));
}
