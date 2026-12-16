/**
 * Speakers page content. The speakers are the speaker wall managed in the
 * QuantumX admin portal, read from quantumx.community at build time (see
 * lib/community.ts), in the portal's order.
 *
 * content/speakers.json holds the headings, plus extras by speaker name that
 * the portal doesn't keep:
 * - `profileUrl`: internal page for the speaker, if we host one.
 * - `links`: any subset of youtube / x / instagram / linkedin / website.
 */

import data from './speakers.json';

export type SpeakerLinks = {
  youtube?: string;
  x?: string;
  instagram?: string;
  linkedin?: string;
  website?: string;
};

export type Speaker = {
  name: string;
  title: string;
  photo?: string;
  profileUrl?: string;
  links?: SpeakerLinks;
};

export const speakersContent = data as {
  heading: string;
  subheading: string;
  extras: Record<string, Pick<Speaker, 'profileUrl' | 'links'>>;
};

/** Initials fallback used when a speaker has no photo. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
