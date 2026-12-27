# Asset Checklist: Scufd Studio Website

Every slot number here matches `DESIGN.md`. Tick items off as you add them.

## How to send files
- Put everything in `Assets/media/`, named by slot: `T-01-gary-vee.mp4`, `C-01-social-currency.jpg`.
- Send original exports, not downloads from YouTube or Instagram. I'll make the compressed web versions, still frames and silent previews.
- **Wide video (16:9):** 1920x1080 or larger, H.264 or ProRes.
- **Vertical video (9:16):** 1080x1920, H.264 or ProRes.
- **Stills:** at least 2400px on the long side. JPG or PNG.
- Include a caption file (.srt) for anything with speech, or tell me the captions are burned in.

**Priority:** **A** = needed to launch. **B** = launch can go ahead, and the section is hidden or simplified until it arrives.

---

**Show order:** Social Currency, Take Your Time, Good Job!, then the rest. Tables follow the order on the page, so slot numbers can look out of sequence. Hosting for each video is listed in `src/data/videos.ts`.

---

## Start with these five
1. H-01 and H-02, the hero cut in both shapes
2. T-01, the original Gary Vee teaser
3. Sammi's dated screenshots, and her approval of the case study
4. R-01, Sammi's testimonial video
5. L-01 to L-06, one SCN broadcast segment and five vertical pieces made from it

---

## Home

| Done | Slot | What it is | Shape | Details | Priority |
|---|---|---|---|---|---|
| [ ] | H-01 | Hero cut for desktop, opening on Gary Vee | 16:9 | 12 to 15 seconds, works silently, loops cleanly. Use wide episode footage, not a cropped vertical teaser. Keep the lower left calm, because the headline sits there | A |
| [ ] | H-02 | Hero cut for phones | 9:16 | 12 to 15 seconds. Can come straight from the Gary Vee teaser. Keep the lower half calm | A |
| [x] | T-01 | Teaser: Gary Vee, *Social Currency* | 9:16 | Full teaser with sound, 1:05 | A |
| [x] | T-06 | Teaser: Bobbi Brown, *Take Your Time* | 9:16 | Full teaser with sound, 1:13 | A |
| [x] | T-08 | Teaser: Anna Mackenzie, *Good Job!* | 9:16 | Full teaser with sound, 0:56. Captions are in the picture. Also used on Podcasts | A |
| [x] | T-02 | Teaser: Evan Spiegel, *Social Currency* | 9:16 | Full teaser with sound, 1:13 | A |
| [x] | T-07 | Teaser: David and Kavi Moltz, *Take Your Time* | 9:16 | Full teaser with sound, 1:08 | A |
| [x] | T-09 | Teaser: Deepica Mutyala, *Good Job!* | 9:16 | Full teaser with sound, 1:12. Captions are in the picture. Also used on Podcasts | A |
| [x] | T-03 | Teaser: Jim McKelvey, *Social Currency* | 9:16 | Full teaser with sound. Case study page only, 0:59 (stops on the end card, before 13 seconds of black) | A |
| [x] | T-04 | Teaser: Dan Clancy, *Social Currency* | 9:16 | Full teaser with sound. Case study page only, 1:07 | A |
| [x] | T-05 | Teaser: Dianna Cohen, *Social Currency* | 9:16 | Full teaser with sound. Case study page only, 1:04 | A |
| [ ] | S-01 | Podcasts panel loop | 16:9 | 6 to 8 seconds, silent, multicam interview | A |
| [ ] | S-02 | Live Shows panel loop | 16:9 | 6 to 8 seconds, silent, a widescreen moment from an SCN broadcast. Not a cropped vertical reel | A |
| [ ] | C-01 | Sammi on the *Social Currency* set | 16:9 | Still, 2400px or wider. Leave space along the bottom for figures | A |
| [ ] | R-01 | Testimonial: Sammi Cohen | 16:9 | Full video with sound, plus a caption file. Tell me if it was shot vertically | A |
| [ ] | R-02 | Testimonial: Jay Moon Fields | 16:9 | Full video with sound, plus a caption file. Also used on Podcasts | A |
| [ ] | R-03 | Testimonial: Seth Kniep, founder of Enduring Legacy Mentors | 16:9 | Full video with sound, plus a caption file | B |
| [ ] | R-04 | Testimonial: Antonio Corsi, North Creative | 16:9 | Video ready. Not placed on a page yet | B |
| [ ] | V-01 | "How we work" video | 16:9 | About 75 seconds. Script is in `WEBSITE-COPY.md`, section 9 | B |

### Show logos
Originals are in `Assets/Show Logos/` and are never changed. `npm run logos` makes the pure white copies in `public/logos/marquee-white/`, used only in the bar under the hero.

| Done | Slot | Show | Priority |
|---|---|---|---|
| [x] | LOGO-01 | Social Currency | A |
| [x] | LOGO-02 | Take Your Time | A |
| [x] | LOGO-05 | Good Job! | A |
| [x] | LOGO-04 | Brydge Club | A |
| [x] | LOGO-03 | Social Commerce Network | A |
| [x] | LOGO-07 | Just For Today | A |
| [x] | LOGO-06 | Nickolas Natali Show | Set in type, no logo needed |

## Podcasts

| Done | Slot | What it is | Shape | Details | Priority |
|---|---|---|---|---|---|
| [ ] | P-01 | Hero loop from a finished episode | 16:9 | 10 to 15 seconds, silent | A |
| [ ] | P-02 | Teaser example | 16:9 | 6 to 10 seconds. A Brydge Club teaser, since those are already widescreen | A |
| [ ] | P-03 | Multicam edit example | 16:9 | 6 to 10 seconds with several camera switches | A |
| [ ] | P-04 | Audio before and after | Audio | The same 10 seconds raw and mastered. I'll build the visual from the real sound | B |
| [ ] | P-05 | Guest intro from *Good Job!* | 16:9 | 5 to 10 seconds. Any of the six guests | A |
| [ ] | P-06 | Four clips from one episode | 9:16 | Four files, 5 seconds each | A |
| [ ] | P-07 | Shared tracker screenshot | 16:9 | Use a sample show, or remove client names, links and private notes | B |

## Live Shows

| Done | Slot | What it is | Shape | Details | Priority |
|---|---|---|---|---|---|
| [ ] | L-01 | One SCN broadcast segment | 16:9 | 20 to 30 seconds | A |
| [ ] | L-02 to L-06 | Five pieces made from that same segment or broadcast | 9:16 | Full pieces. They must really come from L-01's broadcast | A |
| [ ] | L-07 | One SCN graphic | 9:16 | Still or short animation | B |

## Work, show pages and case studies
W-02 to W-06 appear on the Work page and again on each show's own page, so one file covers both.

| Done | Slot | What it is | Shape | Details | Priority |
|---|---|---|---|---|---|
| [ ] | W-01 | Social Currency | 16:9 | Still plus a 6 second silent preview | A |
| [ ] | W-02 | Take Your Time | 16:9 | Same | A |
| [ ] | W-05 | Good Job! with Hanna Goefft | 16:9 | Same | A |
| [ ] | W-04 | Brydge Club | 16:9 | Same | A |
| [ ] | W-03 | Social Commerce Network | 16:9 | Same | A |
| [ ] | W-06 | Just For Today | 16:9 | Same | A |
| [ ] | W-07 | Creators & Coffee, show page | 16:9 | Still, or a 6 second silent preview | B |
| [ ] | W-08 | Smart AF, show page | 16:9 | Still, or a 6 second silent preview | B |
| [ ] | W-09 | hey, wait, show page | 16:9 | Still, or a 6 second silent preview | B |
| [ ] | N-01, N-02 | Two Nickolas Natali Show clips | 9:16 | From Season 3 | B |

## About

| Done | Slot | What it is | Shape | Details | Priority |
|---|---|---|---|---|---|
| [ ] | A-01 | The team at work | 16:9 | The photo on your current site works if you have the full-size original | A |
| [ ] | A-02 | Portrait: Jai | 4:5 | Same light, background, distance and crop as A-03 | A |
| [ ] | A-03 | Portrait: Hardik | 4:5 | Shoot in the same session as A-02 | A |

## Every video, with its ID
One row per video slot. This matches `src/data/videos.ts`, where the ID goes. Mux holds ten videos on the free plan. All nine teasers are on Mux, so the testimonials and V-01 need a bigger plan, or a move to R2. For W slots, a still works in place of a video.

**Mux is connected.** Add the Playback ID to `videos.ts` and the video plays. Its still picture is the thumbnail chosen in Mux, or the middle of the video if none is chosen. **R2 is not connected yet**, so an R2 ID does nothing for now.

Two optional settings sit beside the ID: `end` stops a video early, in seconds, when the file has black or extra footage at the end. `burnedIn: true` starts the CC track switched off when captions are already in the picture.

| Slot | Video | Page | Shape | Host | Sound | ID |
|---|---|---|---|---|---|---|
| T-01 | Gary Vee on Social Currency | Home, Social Currency case study | 9:16 | Mux | Yes | `Jd44zWD7vaxxRjUwp6pq8XPpkUG02Ea4CvsWEN3re3J4` |
| T-06 | Bobbi Brown on Take Your Time | Home | 9:16 | Mux | Yes | `3X87GLCXN7117EfLR7SkWTYkvUZrRMEDfBmriPNOGyk` |
| T-08 | Anna Mackenzie on Good Job! | Home, Podcasts | 9:16 | Mux | Yes | `xsVPTe1JNOQjS5sKOSybHf7htrF00poRw1LHwJs601S02k` |
| T-02 | Evan Spiegel on Social Currency | Home | 9:16 | Mux | Yes | `HVdfNNEFZGpZxj3b4n65Dusil02VqQF019r9v00rGE8K4c` |
| T-07 | David and Kavi Moltz on Take Your Time | Home | 9:16 | Mux | Yes | `Q02AbZmpYBgvbr4DNvXBYvJVft4Nhq83tDYQHDXOYOmo` |
| T-09 | Deepica Mutyala on Good Job! | Home, Podcasts | 9:16 | Mux | Yes | `vuiilJphZIdxL3zoMS6fwCg4RmUo4UTLFmdqS1mMMfA` |
| T-03 | Jim McKelvey on Social Currency | Social Currency case study | 9:16 | Mux | Yes | `SPv3bXknpHVc00axIosiJFz3qQ00FRzyJDdfeT6LQsxnE` |
| T-04 | Dan Clancy on Social Currency | Social Currency case study | 9:16 | Mux | Yes | `XRQhy02wczZAN6byKcY1WghiGQV4BzzGjQ0201IgFNCmQg` |
| T-05 | Dianna Cohen on Social Currency | Social Currency case study | 9:16 | Mux | Yes | `asAo6201M4vLA1FP2hCUZUImkekdZ01GDQl900oOcxnsT4` |
| P-05 | A guest intro from Good Job! with Hanna Goefft | Podcasts | 16:9 | R2 | No | |
| R-01 | Testimonial from Sammi Cohen, host of Social Currency | Home, Social Currency case study | 16:9 | Mux | Yes | |
| R-02 | Testimonial from Jay Moon Fields, host of hey, wait | Home, Podcasts | 16:9 | Mux | Yes | |
| R-03 | Testimonial from Seth Kniep, founder of Enduring Legacy Mentors | Home | 16:9 | Mux | Yes | |
| V-01 | How we work, a short video | Home | 16:9 | Mux | Yes | |
| H-01 | Hero, desktop | Home | 16:9 | R2 | No | |
| H-02 | Hero, phones | Home | 9:16 | R2 | No | |
| S-01 | Panel 01, multicam interview | Home | 16:9 | R2 | No | |
| S-02 | Panel 02, SCN broadcast | Home | 16:9 | R2 | No | |
| P-01 | Hero | Podcasts | 16:9 | R2 | No | |
| P-02 | A teaser | Podcasts | 16:9 | R2 | No | |
| P-03 | A full edit | Podcasts | 16:9 | R2 | No | |
| P-04 | Clean audio, before and after | Podcasts | 16:9 | R2 | No | |
| P-06-1 | Social clip 1 of 4 | Podcasts | 9:16 | R2 | No | |
| P-06-2 | Social clip 2 of 4 | Podcasts | 9:16 | R2 | No | |
| P-06-3 | Social clip 3 of 4 | Podcasts | 9:16 | R2 | No | |
| P-06-4 | Social clip 4 of 4 | Podcasts | 9:16 | R2 | No | |
| L-01 | SCN broadcast segment | Live Shows | 16:9 | R2 | Yes | |
| L-02 | Reel | Live Shows | 9:16 | R2 | No | |
| L-03 | Captioned reel | Live Shows | 9:16 | R2 | No | |
| L-04 | Short | Live Shows | 9:16 | R2 | No | |
| L-05 | Short | Live Shows | 9:16 | R2 | No | |
| L-06 | Reel | Live Shows | 9:16 | R2 | No | |
| L-07 | Graphic, still or animated | Live Shows | 9:16 | R2 | No | |
| W-01 | Social Currency | Work | 16:9 | R2 | No | |
| W-02 | Take Your Time | Work and /work/take-your-time | 16:9 | R2 | No | |
| W-05 | Good Job! | Work and /work/good-job | 16:9 | R2 | No | |
| W-04 | Brydge Club | Work and /work/brydge-club | 16:9 | R2 | No | |
| W-03 | Social Commerce Network | Work and /work/social-commerce-network | 16:9 | R2 | No | |
| W-06 | Just For Today | Work and /work/just-for-today | 16:9 | R2 | No | |
| W-07 | Creators & Coffee | /work/creators-and-coffee | 16:9 | R2 | No | |
| W-08 | Smart AF | /work/smart-af | 16:9 | R2 | No | |
| W-09 | hey, wait | /work/hey-wait | 16:9 | R2 | No | |
| N-01 | Season 3 clip | /work/nickolas-natali | 9:16 | R2 | Yes | |
| N-02 | Season 3 clip | /work/nickolas-natali | 9:16 | R2 | Yes | |

R-04 (Antonio Corsi) is left out because it has no place on a page yet. C-01, P-07 and A-01 to A-03 are stills.

## Proof to keep on file
These don't appear on the site, but they back up what it says.

- [ ] Dated screenshots of Sammi's channel at about 1.7K and 100K
- [ ] Sammi's written approval of her case study, including the freelancer detail and "0 missed uploads"
- [ ] Nickolas Natali's 2024 Spotify Wrapped screenshot
- [ ] Episode list behind "300+"
- [ ] OK from clients whose footage appears, especially the examples from your pricing email

## What I'll make
- [x] Clean S mark: `Assets/scufd-mark.svg`
- [ ] Browser tab icon and phone icon from the S
- [ ] Social sharing image for each page
- [ ] Compressed videos, still frames and silent previews
- [ ] Descriptions of images for screen readers
- [ ] Geist and Geist Mono font files, hosted with the site
