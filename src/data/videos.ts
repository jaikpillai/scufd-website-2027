// The videos we host online, in the order the shows are ranked everywhere on the site:
// 1. Social Currency  2. Take Your Time  3. Good Job!
// Slot numbers match ASSET-CHECKLIST.md. This file sets the order and captions of the teaser rows.
//
// host 'mux': watched with sound. The free plan holds 10 videos, and the 10 below fill it.
// host 'r2':  silent loops, plus videos with sound that don't fit in the Mux ten.
// id stays null until the video is uploaded. The player is not connected to Mux or R2 yet.
import type { Shape, SlotId } from './slots';

export interface Video {
  slot: SlotId;
  show: string;
  who: string;
  host: 'mux' | 'r2';
  id: string | null;
}

const SC = 'Social Currency', TYT = 'Take Your Time', GJ = 'Good Job!';

/** Homepage row. Two per show, taking turns in rank order. */
export const homeTeasers: Video[] = [
  { slot: 'T-01', show: SC, who: 'Gary Vee', host: 'mux', id: null },
  { slot: 'T-06', show: TYT, who: 'Bobbi Brown', host: 'mux', id: null },
  { slot: 'T-08', show: GJ, who: 'Anna Mackenzie, startup advisor,', host: 'mux', id: null },
  { slot: 'T-02', show: SC, who: 'Evan Spiegel, Snap,', host: 'mux', id: null },
  { slot: 'T-07', show: TYT, who: 'David and Kavi Moltz, D.S. & Durga,', host: 'mux', id: null },
  { slot: 'T-09', show: GJ, who: 'Deepica Mutyala, founder of Live Tinted,', host: 'mux', id: null },
];

/** Social Currency case study. Gary Vee's teaser (T-01) plays there too. */
export const caseStudyTeasers: Video[] = [
  { slot: 'T-03', show: SC, who: 'Jim McKelvey', host: 'r2', id: null },
  { slot: 'T-04', show: SC, who: 'Dan Clancy', host: 'r2', id: null },
  { slot: 'T-05', show: SC, who: 'Dianna Cohen', host: 'r2', id: null },
];

/** Good Job! guest intro, in the "A guest intro" tile on Podcasts. */
export const guestIntro: Video = { slot: 'P-05', show: GJ, who: 'Guest intro', host: 'r2', id: null };

/** Silent loops in the two homepage panels, 01 Podcasts and 02 Live shows. Both widescreen, so the panels match. */
export const panelLoops: (Video & { shape: Shape })[] = [
  { slot: 'S-01', shape: '16:9', show: 'Podcasts panel', who: 'Multicam interview', host: 'r2', id: null },
  { slot: 'S-02', shape: '16:9', show: 'Social Commerce Network', who: 'Clip from a broadcast', host: 'r2', id: null },
];

export const testimonials: Video[] = [
  { slot: 'R-01', show: SC, who: 'Sammi Cohen', host: 'mux', id: null },
  { slot: 'R-02', show: 'hey, wait', who: 'Jay Moon Fields', host: 'mux', id: null },
  { slot: 'R-03', show: 'Enduring Legacy Mentors', who: 'Seth Kniep', host: 'mux', id: null },
];

export const howWeWork: Video = { slot: 'V-01', show: 'Scufd Studio', who: 'How we work', host: 'mux', id: null };
