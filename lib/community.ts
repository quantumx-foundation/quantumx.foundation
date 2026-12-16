/**
 * Events and speakers come from quantumx.community, which reads them from the
 * QuantumX admin portal. This site is a static export, so they are written
 * into the pages at build time (for search engines and a first paint with no
 * pop-in), then read again in the browser (lib/use-live.ts) so a change shows
 * without a rebuild. A failed read here fails the build, and Netlify keeps the
 * last good deploy live.
 *
 * Read with node:https rather than fetch: Next caches fetch between builds and
 * treats an uncached fetch as a page that renders per visit, which a static
 * export can't have. Only server components import this file.
 */

import { get } from 'node:https';
import type { Event } from '@/content/events';
import type { Speaker } from '@/content/speakers';
import { COMMUNITY_API, toEvents, toSpeakers, type FeedEvent, type FeedSpeaker } from '@/content/feed';

const ORIGIN = (process.env.COMMUNITY_API_ORIGIN || COMMUNITY_API).replace(/\/$/, '');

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

/** Every listed event, upcoming soonest first, then past most recent first. */
export async function loadEvents(): Promise<Event[]> {
  return toEvents(await read<{ events: FeedEvent[] }>('/api/events'));
}

/** The speaker wall, in the admin portal's order. */
export async function loadSpeakers(): Promise<Speaker[]> {
  return toSpeakers(await read<{ speakers: FeedSpeaker[] }>('/api/speakers'));
}
