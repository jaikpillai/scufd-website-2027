// Every show named on the site, in ranked order. The Work page, Podcasts list, footer and
// show pages all read from here. Shows with `page` get /work/<slug>. Two have full
// case studies in src/pages/work/. The rest are named without a link.
// Links were checked against each platform on 2026-12-26. Add one only after opening it.
import type { SlotId } from './slots';

export interface ShowPage {
  about: string;
  /** One line above the list. */
  part: string;
  work: [title: string, detail?: string][];
  links: [label: string, url: string][];
  description: string;
}
export interface Show {
  slug: string;
  name: string;
  host: string;
  kind: 'Podcast' | 'Live show';
  slot?: SlotId;
  /** Featured shows get a still and a line on Work. The rest sit under "Also worked with". */
  featured?: string;
  cta?: [label: string, href: string];
  caseStudy?: boolean;
  page?: ShowPage;
}

export const shows: Show[] = [
  {
    slug: 'social-currency', name: 'Social Currency', host: 'Sammi Cohen', kind: 'Podcast', slot: 'W-01', caseStudy: true,
    featured: 'Sammi Cohen on the stories shaping business and culture. 60+ episodes.',
    cta: ['Read the case study', '/work/social-currency'],
  },
  {
    slug: 'take-your-time', name: 'Take Your Time', host: 'Dianna Cohen', kind: 'Podcast', slot: 'W-02',
    featured: 'Crown Affair founder Dianna Cohen on making things and defining success for yourself.',
    page: {
      about: 'Crown Affair founder Dianna Cohen on making things and defining success for yourself. Guests have included Bobbi Brown, and David and Kavi Moltz of D.S. & Durga.',
      part: 'We handle all the post-production, plus distribution.',
      work: [['Full episodes', 'Edited, mixed and sound designed.'], ['Teasers', 'A custom trailer for the conversation.'], ['Social cuts', 'Short moments, ready to post.'], ['Distribution', 'Publishing the finished episodes.']],
      links: [['Website', 'https://www.takeyourtimeuniverse.com/'], ['YouTube', 'https://www.youtube.com/@diannacohen'], ['Spotify', 'https://open.spotify.com/show/3axzhup3xHnmKDN0RguMWO'], ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/take-your-time/id1896516883']],
      description: 'Take Your Time is hosted by Crown Affair founder Dianna Cohen. Scufd Studio handles all the post-production, plus distribution.',
    },
  },
  {
    slug: 'good-job', name: 'Good Job!', host: 'Hanna Goefft', kind: 'Podcast', slot: 'W-05',
    featured: 'Hanna Goefft on career decisions, with guests including Live Tinted founder Deepica Mutyala. A six-episode series with Robert Half.',
    page: {
      about: 'Hanna Goefft asks people with unusual careers how they made each decision. Guests include Live Tinted founder Deepica Mutyala and startup advisor Anna Mackenzie. A six-episode series with Robert Half.',
      part: 'We did all the post-production, across all six episodes.',
      work: [['Full episodes', 'Edited, mixed and sound designed.'], ['Teasers', 'Each cut to its own pace.'], ['Guest intros', 'Custom graphics for each guest.'], ['Social cuts', 'Short moments, ready to post.']],
      links: [['YouTube', 'https://www.youtube.com/playlist?list=PLRGHFY5WEkH4'], ['Hanna’s newsletter', 'https://hannagetshired.substack.com/']],
      description: 'Good Job! is a six-episode series from Hanna Goefft and Robert Half. Scufd Studio did the post-production, from full episodes to guest intros.',
    },
  },
  {
    slug: 'brydge-club', name: 'Brydge Club', host: 'Ruffin Mitchener', kind: 'Podcast', slot: 'W-04',
    featured: 'Ruffin Mitchener with the female founders and investors behind well-known companies.',
    page: {
      about: 'Ruffin Mitchener with the female founders and investors behind well-known companies. Episodes have told the stories of Bobbie, Vanta, Figs and Primal Kitchen.',
      part: 'All the post-production, plus distribution.',
      work: [['Full episodes', 'Edited, mixed and sound designed.'], ['Teasers', 'Widescreen, made to play before the episode starts.'], ['Social cuts', 'Short moments, ready to post.'], ['Distribution', 'Publishing the finished episodes.']],
      links: [['YouTube', 'https://www.youtube.com/@brydgeclub'], ['Spotify', 'https://open.spotify.com/show/0g1GQomnbQUOJtYVBoCDzZ'], ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/brydge-club-by-ruffin-mitchener/id1647851504'], ['Substack', 'https://brydgeclub.substack.com/']],
      description: 'On Brydge Club, Ruffin Mitchener talks to female founders and investors. Scufd Studio handled all the post-production, plus distribution.',
    },
  },
  {
    slug: 'social-commerce-network', name: 'Social Commerce Network', host: 'Sammi Cohen and Alaina Hartley', kind: 'Live show', slot: 'W-03',
    featured: 'Business news with Sammi Cohen and Alaina Hartley, turned into social content overnight.',
    cta: ['Explore live shows', '/live-shows'],
    page: {
      about: 'A live business news show about consumer brands, tech, media and the creator economy. It airs from Los Angeles on Tuesdays, Wednesdays and Thursdays at 11am Pacific.',
      part: 'We’ve been SCN’s post-production team since launch.',
      work: [['Reels and shorts', 'Cut from each broadcast and delivered overnight.'], ['Graphics', 'Made from the same broadcast.']],
      links: [['Website', 'https://www.scn.live/'], ['YouTube', 'https://www.youtube.com/@watchscn_live'], ['Spotify', 'https://open.spotify.com/show/5OEZuo7E6l6b7fY8emU0K1'], ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/scn/id6815863554']],
      description: 'Social Commerce Network is a live business news show. Scufd Studio turns each broadcast into reels, shorts and graphics overnight.',
    },
  },
  {
    slug: 'just-for-today', name: 'Just For Today', host: 'Adriana Sansam', kind: 'Podcast', slot: 'W-06',
    featured: 'Adriana Sansam on grief after losing her husband, and on moving forward.',
    page: {
      about: 'Adriana Sansam on grief after losing her husband, and on moving forward. Her guests talk about addiction, sobriety and life after loss.',
      part: 'All the post-production, plus distribution.',
      work: [['Full episodes', 'The whole edit, from raw recording to finished episode.'], ['Podcast intro', 'A custom opening made by our team.'], ['Social clips', 'Taken from the episodes.'], ['Distribution', 'Publishing the finished episodes.']],
      links: [['YouTube', 'https://www.youtube.com/@justfortodaypodcast'], ['Spotify', 'https://open.spotify.com/show/3wnhsRjzEZBXrtmXhL4eYq'], ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/just-for-today-podcast/id1800278399']],
      description: 'On Just For Today, Adriana Sansam talks about grief and moving forward. Scufd Studio worked on its episodes, intro, clips and distribution.',
    },
  },
  { slug: 'nickolas-natali', name: 'Nickolas Natali Show', host: 'Nickolas Natali', kind: 'Podcast', slot: 'N-01', caseStudy: true },
  {
    slug: 'creators-and-coffee', name: 'Creators & Coffee', host: 'Erica Sietsma', kind: 'Podcast', slot: 'W-07',
    page: {
      about: 'Autofluencer’s show for car and motorsport creators. Erica Sietsma asks racers, builders and brands how sponsorships get signed and audiences grow.',
      part: 'We helped launch the series, and handle all its post-production and distribution.',
      work: [['Concept', 'From the first idea for the series.'], ['Brand identity', 'One look across YouTube and LinkedIn.'], ['Full episodes', '40+ edited so far.'], ['Distribution', 'Publishing the finished episodes.']],
      links: [['YouTube', 'https://www.youtube.com/playlist?list=PL38_59WU2kP41rWMWYVScaXpggers5a4j']],
      description: 'Creators & Coffee is Autofluencer’s show for car and motorsport creators. Scufd Studio handled its concept, brand identity, post-production and distribution.',
    },
  },
  {
    slug: 'smart-af', name: 'Smart AF', host: 'Erica Sietsma', kind: 'Podcast', slot: 'W-08',
    page: {
      about: 'Autofluencer’s show for automotive, motorsport and outdoor brands. Erica Sietsma asks marketers and founders what is working in affiliate programs, sponsorships and branding.',
      part: 'We edit the show for Autofluencer, who also make Creators & Coffee.',
      work: [['Episodes', 'Edited from the raw recordings.']],
      links: [['YouTube', 'https://www.youtube.com/playlist?list=PL38_59WU2kP6XPJFXoK5C3pBDUxBZ13AT'], ['Spotify', 'https://open.spotify.com/show/2aZmwq6ex45STAl6JkRqn3'], ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/smart-af-by-autofluencer/id1895386811']],
      description: 'Smart AF is Autofluencer’s podcast for automotive, motorsport and outdoor brands, hosted by Erica Sietsma. Episodes edited by Scufd Studio.',
    },
  },
  {
    slug: 'hey-wait', name: 'hey, wait', host: 'Jay Moon Fields', kind: 'Podcast', slot: 'W-09',
    page: {
      about: 'Somatic coach Jay Moon Fields on people-pleasing: where the habit comes from, and how to stop. Solo episodes run alongside conversations with guests.',
      part: 'We worked on part of the show’s run.',
      work: [['Episodes', 'Edited, with extra visuals for people watching on YouTube.'], ['Animated intro', 'Made for the show.'], ['Social clips', 'Picked from each conversation by our team.']],
      links: [['Website', 'https://www.jaymoonfields.com/'], ['Spotify', 'https://open.spotify.com/show/4ggpeSHBZ1358MoNXt6tdE'], ['Apple Podcasts', 'https://podcasts.apple.com/us/podcast/hey-wait/id1810486310']],
      description: 'hey, wait is Jay Moon Fields’ podcast on people-pleasing and how to stop. Scufd Studio worked on episodes, clips and the animated intro.',
    },
  },
  // Named only, at Hardik's request (2026-12-26): no page and no links.
  { slug: 'jodcast', name: 'JODcast', host: 'Just One Dime', kind: 'Podcast' },
  // We did the post-production for five episodes.
  { slug: 'the-breadwinners', name: 'The Breadwinners', host: 'Alexis Contos', kind: 'Podcast' },
];

/** Stops a line from breaking inside a hyphenated word such as post-production. */
export const keep = (s: string) => s.replace(/(\w)-(?=\w)/g, '$1-\u2060');

/** Undefined for shows we only name. */
export const showUrl = (s: Show) => (s.page || s.caseStudy ? `/work/${s.slug}` : undefined);
