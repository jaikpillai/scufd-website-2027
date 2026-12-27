// Every media slot on the site. Numbers match ASSET-CHECKLIST.md.
// `label` is read out by screen readers, so describe what is in the picture.
export type Shape = '16:9' | '9:16' | '4:5';
export type Tone = 'dusk' | 'night' | 'late' | 'dawn';
export interface SlotInfo {
  shape: Shape;
  kind: 'video' | 'image' | 'either';
  priority: 'A' | 'B';
  label: string;
  tone: Tone;
  time?: string;
}

const s = (
  shape: Shape, kind: SlotInfo['kind'], priority: 'A' | 'B', tone: Tone, label: string, time?: string,
): SlotInfo => ({ shape, kind, priority, tone, label, time });

const list = {
  'H-01': s('16:9', 'video', 'A', 'late', 'Moments from episodes we finished, opening on Gary Vee'),
  'H-02': s('9:16', 'video', 'A', 'late', 'Moments from episodes we finished, opening on Gary Vee'),
  'T-01': s('9:16', 'video', 'A', 'dusk', 'Teaser: Gary Vee on Social Currency', '1:05'),
  'T-02': s('9:16', 'video', 'A', 'late', 'Teaser: Evan Spiegel on Social Currency', '1:13'),
  'T-03': s('9:16', 'video', 'A', 'night', 'Teaser: Jim McKelvey on Social Currency', '0:59'),
  'T-04': s('9:16', 'video', 'A', 'dusk', 'Teaser: Dan Clancy on Social Currency', '1:07'),
  'T-05': s('9:16', 'video', 'A', 'late', 'Teaser: Dianna Cohen on Social Currency', '1:04'),
  'T-06': s('9:16', 'video', 'A', 'night', 'Teaser: Bobbi Brown on Take Your Time', '1:13'),
  'T-07': s('9:16', 'video', 'A', 'dusk', 'Teaser: David and Kavi Moltz on Take Your Time', '1:08'),
  'T-08': s('9:16', 'video', 'A', 'late', 'Teaser: Anna Mackenzie on Good Job!', '0:56'),
  'T-09': s('9:16', 'video', 'A', 'dusk', 'Teaser: Deepica Mutyala on Good Job!', '1:12'),
  'S-01': s('16:9', 'video', 'A', 'dusk', 'A multicam podcast interview'),
  'S-02': s('16:9', 'video', 'A', 'night', 'A Social Commerce Network broadcast'),
  'C-01': s('16:9', 'image', 'A', 'late', 'Sammi Cohen on the Social Currency set'),
  'R-01': s('16:9', 'video', 'A', 'dusk', 'Testimonial from Sammi Cohen, host of Social Currency'),
  'R-02': s('16:9', 'video', 'A', 'late', 'Testimonial from Jay Moon Fields, host of hey, wait'),
  'R-03': s('16:9', 'video', 'B', 'night', 'Testimonial from Seth Kniep, founder of Enduring Legacy Mentors'),
  'V-01': s('16:9', 'video', 'B', 'night', 'How we work, a short video'),
  'P-01': s('16:9', 'video', 'A', 'dusk', 'A finished podcast episode'),
  'P-02': s('16:9', 'video', 'A', 'dusk', 'A teaser from Brydge Club'),
  'P-03': s('16:9', 'video', 'A', 'late', 'Example of a multicam edit'),
  'P-04': s('16:9', 'either', 'B', 'night', 'Audio before and after mastering'),
  'P-05': s('16:9', 'video', 'A', 'dusk', 'A guest intro from Good Job! with Hanna Goefft'),
  'P-06-1': s('9:16', 'video', 'A', 'late', 'Social clip, one of four from the same episode'),
  'P-06-2': s('9:16', 'video', 'A', 'dusk', 'Social clip, two of four from the same episode'),
  'P-06-3': s('9:16', 'video', 'A', 'night', 'Social clip, three of four from the same episode'),
  'P-06-4': s('9:16', 'video', 'A', 'late', 'Social clip, four of four from the same episode'),
  'P-07': s('16:9', 'image', 'B', 'night', 'The shared tracker for a show'),
  'L-01': s('16:9', 'video', 'A', 'night', 'A Social Commerce Network broadcast'),
  'L-02': s('9:16', 'video', 'A', 'late', 'A reel made from the broadcast'),
  'L-03': s('9:16', 'video', 'A', 'night', 'A captioned reel made from the broadcast'),
  'L-04': s('9:16', 'video', 'A', 'dusk', 'A short made from the broadcast'),
  'L-05': s('9:16', 'video', 'A', 'night', 'A short made from the broadcast'),
  'L-06': s('9:16', 'video', 'A', 'late', 'A reel made from the broadcast'),
  'L-07': s('9:16', 'either', 'B', 'late', 'A graphic made for Social Commerce Network'),
  'W-01': s('16:9', 'either', 'A', 'dusk', 'Social Currency'),
  'W-02': s('16:9', 'either', 'A', 'late', 'Take Your Time'),
  'W-03': s('16:9', 'either', 'A', 'night', 'Social Commerce Network'),
  'W-04': s('16:9', 'either', 'A', 'dusk', 'Brydge Club'),
  'W-05': s('16:9', 'either', 'A', 'late', 'Good Job! with Hanna Goefft'),
  'W-06': s('16:9', 'either', 'A', 'night', 'Just For Today'),
  'W-07': s('16:9', 'either', 'B', 'dusk', 'Creators & Coffee'),
  'W-08': s('16:9', 'either', 'B', 'night', 'Smart AF'),
  'W-09': s('16:9', 'either', 'B', 'late', 'hey, wait with Jay Moon Fields'),
  'N-01': s('9:16', 'video', 'B', 'night', 'Clip from Season 3 of the Nickolas Natali Show'),
  'N-02': s('9:16', 'video', 'B', 'late', 'Clip from Season 3 of the Nickolas Natali Show'),
  'A-01': s('16:9', 'image', 'A', 'late', 'The Scufd Studio team at work'),
  'A-02': s('4:5', 'image', 'A', 'late', 'Jai Krishnan Pillai'),
  'A-03': s('4:5', 'image', 'A', 'late', 'Hardik Mishra'),
} satisfies Record<string, SlotInfo>;
export type SlotId = keyof typeof list;
export const slots: Record<string, SlotInfo> = list;

// The bar under the homepage hero, in ranked order. Files are pure white copies made by
// `npm run logos` and used nowhere else. `size` is the height in px on desktop, set by eye
// so wide and tall marks carry the same weight. No `file` means the name is set in type.
export interface Logo { id: string; slug: string; name: string; file?: string; w?: number; h?: number; size?: number }
const white = (slug: string) => `/logos/marquee-white/${slug}.png`;
export const logos: Logo[] = [
  { id: 'LOGO-01', slug: 'social-currency', name: 'Social Currency', file: white('social-currency'), w: 383, h: 200, size: 48 },
  { id: 'LOGO-02', slug: 'take-your-time', name: 'Take Your Time', file: white('take-your-time'), w: 2000, h: 200, size: 19 },
  { id: 'LOGO-05', slug: 'good-job', name: 'Good Job!', file: white('good-job'), w: 1097, h: 200, size: 23 },
  { id: 'LOGO-04', slug: 'brydge-club', name: 'Brydge Club', file: white('brydge-club'), w: 1450, h: 200, size: 22 },
  { id: 'LOGO-03', slug: 'social-commerce-network', name: 'Social Commerce Network', file: white('social-commerce-network'), w: 799, h: 200, size: 26 },
  { id: 'LOGO-07', slug: 'just-for-today', name: 'Just For Today', file: white('just-for-today'), w: 515, h: 200, size: 46 },
  { id: 'LOGO-06', slug: 'nickolas-natali', name: 'Nickolas Natali Show' },
];
