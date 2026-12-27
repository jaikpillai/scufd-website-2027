// The videos we host online, in the order the shows are ranked everywhere on the site:
// 1. Social Currency  2. Take Your Time  3. Good Job!
// Every slot that can hold a video is listed here once. Slot numbers match ASSET-CHECKLIST.md.
// `npm run media` warns if one is missing. This file also sets the order and captions of the teaser rows.
//
// host 'mux': watched with sound. The free plan holds 10 videos. All nine teasers are on Mux, which leaves
// one free place for the three testimonials and V-01: those four need a bigger plan, or a move to R2.
// host 'r2':  silent loops, plus videos with sound that don't fit in the Mux ten.
// To add a video, put its Mux Playback ID or R2 file name in `id`, for example id: 'abc123'.
// id stays null until the video is uploaded. Mux is connected: add an ID and the video plays.
// R2 is not connected yet, so an R2 id does nothing for now.
import type { SlotId } from './slots';

export interface Video {
  slot: SlotId;
  show: string;
  who: string;
  host: 'mux' | 'r2';
  id: string | null;
  /** Stop here, in seconds, if the file has extra footage or black at the end. */
  end?: number;
  /** The captions are part of the picture, so the CC track starts switched off. */
  burnedIn?: boolean;
}

const SC = 'Social Currency', TYT = 'Take Your Time', GJ = 'Good Job!';

/** Homepage row. Two per show, taking turns in rank order. */
export const homeTeasers: Video[] = [
  { slot: 'T-01', show: SC, who: 'Gary Vee', host: 'mux', id: 'Jd44zWD7vaxxRjUwp6pq8XPpkUG02Ea4CvsWEN3re3J4', end: 65.8, burnedIn: true },
  { slot: 'T-06', show: TYT, who: 'Bobbi Brown', host: 'mux', id: '3X87GLCXN7117EfLR7SkWTYkvUZrRMEDfBmriPNOGyk', burnedIn: true },
  { slot: 'T-08', show: GJ, who: 'Anna Mackenzie, startup advisor,', host: 'mux', id: 'xsVPTe1JNOQjS5sKOSybHf7htrF00poRw1LHwJs601S02k', burnedIn: true },
  { slot: 'T-02', show: SC, who: 'Evan Spiegel, Snap,', host: 'mux', id: 'HVdfNNEFZGpZxj3b4n65Dusil02VqQF019r9v00rGE8K4c', burnedIn: true },
  { slot: 'T-07', show: TYT, who: 'David and Kavi Moltz, D.S. & Durga,', host: 'mux', id: 'Q02AbZmpYBgvbr4DNvXBYvJVft4Nhq83tDYQHDXOYOmo', burnedIn: true },
  { slot: 'T-09', show: GJ, who: 'Deepica Mutyala, founder of Live Tinted,', host: 'mux', id: 'vuiilJphZIdxL3zoMS6fwCg4RmUo4UTLFmdqS1mMMfA', burnedIn: true },
];

/** Social Currency case study. Gary Vee's teaser (T-01) plays there too. */
export const caseStudyTeasers: Video[] = [
  { slot: 'T-03', show: SC, who: 'Jim McKelvey', host: 'mux', id: 'SPv3bXknpHVc00axIosiJFz3qQ00FRzyJDdfeT6LQsxnE', end: 59.5, burnedIn: true },
  { slot: 'T-04', show: SC, who: 'Dan Clancy', host: 'mux', id: 'XRQhy02wczZAN6byKcY1WghiGQV4BzzGjQ0201IgFNCmQg', burnedIn: true },
  { slot: 'T-05', show: SC, who: 'Dianna Cohen', host: 'mux', id: 'asAo6201M4vLA1FP2hCUZUImkekdZ01GDQl900oOcxnsT4', burnedIn: true },
];

/** Good Job! guest intro, in the "A guest intro" tile on Podcasts. */
export const guestIntro: Video = { slot: 'P-05', show: GJ, who: 'Guest intro', host: 'r2', id: null };

export const testimonials: Video[] = [
  { slot: 'R-01', show: SC, who: 'Sammi Cohen', host: 'mux', id: null },
  { slot: 'R-02', show: 'hey, wait', who: 'Jay Moon Fields', host: 'mux', id: null },
  { slot: 'R-03', show: 'Enduring Legacy Mentors', who: 'Seth Kniep', host: 'mux', id: null },
];

export const howWeWork: Video = { slot: 'V-01', show: 'Scufd Studio', who: 'How we work', host: 'mux', id: null };

/** A video that needs no caption on the page. `page` says where it appears. */
export interface Clip { slot: SlotId; page: string; what: string; host: 'mux' | 'r2'; id: string | null }

export const clips: Clip[] = [
  // Home
  { slot: 'H-01', page: 'Home', what: 'Hero, desktop', host: 'r2', id: null },
  { slot: 'H-02', page: 'Home', what: 'Hero, phones', host: 'r2', id: null },
  { slot: 'S-01', page: 'Home', what: 'Panel 01, multicam interview', host: 'r2', id: null },
  { slot: 'S-02', page: 'Home', what: 'Panel 02, SCN broadcast', host: 'r2', id: null },
  // Podcasts
  { slot: 'P-01', page: 'Podcasts', what: 'Hero', host: 'r2', id: null },
  { slot: 'P-02', page: 'Podcasts', what: 'A teaser', host: 'r2', id: null },
  { slot: 'P-03', page: 'Podcasts', what: 'A full edit', host: 'r2', id: null },
  { slot: 'P-04', page: 'Podcasts', what: 'Clean audio, before and after', host: 'r2', id: null },
  { slot: 'P-06-1', page: 'Podcasts', what: 'Social clip 1 of 4', host: 'r2', id: null },
  { slot: 'P-06-2', page: 'Podcasts', what: 'Social clip 2 of 4', host: 'r2', id: null },
  { slot: 'P-06-3', page: 'Podcasts', what: 'Social clip 3 of 4', host: 'r2', id: null },
  { slot: 'P-06-4', page: 'Podcasts', what: 'Social clip 4 of 4', host: 'r2', id: null },
  // Live Shows
  { slot: 'L-01', page: 'Live Shows', what: 'SCN broadcast segment', host: 'r2', id: null },
  { slot: 'L-02', page: 'Live Shows', what: 'Reel', host: 'r2', id: null },
  { slot: 'L-03', page: 'Live Shows', what: 'Captioned reel', host: 'r2', id: null },
  { slot: 'L-04', page: 'Live Shows', what: 'Short', host: 'r2', id: null },
  { slot: 'L-05', page: 'Live Shows', what: 'Short', host: 'r2', id: null },
  { slot: 'L-06', page: 'Live Shows', what: 'Reel', host: 'r2', id: null },
  { slot: 'L-07', page: 'Live Shows', what: 'Graphic, still or animated', host: 'r2', id: null },
  // Work and the show pages: a silent preview, or leave as null to use a still.
  { slot: 'W-01', page: 'Work', what: SC, host: 'r2', id: null },
  { slot: 'W-02', page: 'Work and /work/take-your-time', what: TYT, host: 'r2', id: null },
  { slot: 'W-05', page: 'Work and /work/good-job', what: GJ, host: 'r2', id: null },
  { slot: 'W-04', page: 'Work and /work/brydge-club', what: 'Brydge Club', host: 'r2', id: null },
  { slot: 'W-03', page: 'Work and /work/social-commerce-network', what: 'Social Commerce Network', host: 'r2', id: null },
  { slot: 'W-06', page: 'Work and /work/just-for-today', what: 'Just For Today', host: 'r2', id: null },
  { slot: 'W-07', page: '/work/creators-and-coffee', what: 'Creators & Coffee', host: 'r2', id: null },
  { slot: 'W-08', page: '/work/smart-af', what: 'Smart AF', host: 'r2', id: null },
  { slot: 'W-09', page: '/work/hey-wait', what: 'hey, wait', host: 'r2', id: null },
  { slot: 'N-01', page: '/work/nickolas-natali', what: 'Season 3 clip', host: 'r2', id: null },
  { slot: 'N-02', page: '/work/nickolas-natali', what: 'Season 3 clip', host: 'r2', id: null },
];

/** Every video on the site, for `npm run media`. */
export const allVideos = [...homeTeasers, ...caseStudyTeasers, guestIntro, ...testimonials, howWeWork, ...clips];
