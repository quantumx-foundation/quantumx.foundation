'use client';

import { useEffect, useState } from 'react';
import { COMMUNITY_API } from '@/content/feed';

/**
 * Starts from the list written into the page at build time, then fetches the
 * live feed and swaps it in if it has changed since. On any failure the built
 * list stays, so the page never empties.
 */
export function useLive<Feed, Item>(built: Item[], path: string, map: (feed: Feed) => Item[]): Item[] {
  const [items, setItems] = useState(built);
  useEffect(() => {
    const abort = new AbortController();
    fetch(`${COMMUNITY_API}${path}`, { signal: abort.signal })
      .then((response) => (response.ok ? (response.json() as Promise<Feed>) : Promise.reject(response.status)))
      .then((feed) => {
        const live = map(feed);
        if (live.length > 0 && JSON.stringify(live) !== JSON.stringify(built)) setItems(live);
      })
      .catch(() => {});
    return () => abort.abort();
    // built and map are fixed for the page's life.
  }, [path]);
  return items;
}
