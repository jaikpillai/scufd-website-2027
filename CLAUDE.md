# Scufd Studio Website

Marketing site for Scufd Studio, a post-production team for podcasts and live shows. Its one job is to get the right visitor to book a call. The owner, Hardik, doesn't code, so explain choices in plain English.

**Status (2026-12-20):** v1 of every page is built with Astro and GSAP (see `README.md`) and is waiting for Hardik's review. Test deploy on Vercel at scufd-website-2027.vercel.app (auto-deploys from `main`). Not on scufdstudio.com yet. All nine teasers (T-01 to T-09) are filled, the other media slots are empty.

## Read before building
| File | Use it for |
|---|---|
| `DESIGN.md` | Look, layout, motion, media slots, decisions and open items |
| `WEBSITE-COPY.md` | Final words for every page, plus pre-publish checks |
| `ASSET-CHECKLIST.md` | Slot numbers, file specs, what's still missing |
| `.agents/product-marketing.md` | Audience, offer, voice and proof. Use it as the product brief (there is no PRODUCT.md) |
| `CONTEXT-AND-AUDIT.md` | Background, old-site audit, redirects. **Some facts are out of date** |
| `src/data/videos.ts` | Teaser order and captions, and where each video is hosted. Mux works: paste a Playback ID and the video plays (all nine teasers are live). R2 isn't connected yet |
| `src/data/shows.ts` | Every show: page copy, host, links, slot. Feeds Work, Podcasts, the footer and the show pages. JODcast and The Breadwinners are named only, with no page or links. The footer shows the top four. Never add a link without opening it. Never link justonedime.com, it is now a gambling site |
| `Assets/` | `scufd-mark.svg` is the logo to use. `Show Logos/` holds the client originals, never edit them: `npm run logos` makes the white copies for the homepage bar. Client media goes in `Assets/media/` |
| `references/` | Screenshots of the three reference sites, intro keyframes and videos, and `intro/scufd-intro-storyboard.png` |

**If files disagree:** `DESIGN.md` wins on looks, `WEBSITE-COPY.md` wins on words, and both beat the audit. `COPY-DRAFT.md` is superseded. `2027-Growth-Blueprint.md` and audit section 12 are private.

## Non-negotiables

### Intro
- Opens on a pure black frame for about 150ms with the S fully hidden, then the S from `Assets/scufd-mark.svg` forms: grains gather, it sharpens, the screen splits along the 54 degree slash, the S moves to the header
- Finished and usable at 2.3s (allowed range 2.2 to 2.4s). Hardik set this on 2026-12-20, so don't revert to the old 1.6s limit
- Once per session through `sessionStorage`, checked before first paint. Any input skips it
- `/?intro=1` replays it every time, for testing
- Skipped for reduced motion. Real hero content sits underneath

### Reference direction
- **Metro Media House:** copy tone and structure
- **Morez:** visuals, typography, vibe
- **Askane:** transitions, dark editorial feel, pacing
- Borrow the approach only. Never copy their wording, artwork or code

### Media
- Slots are true 16:9 or 9:16. The only exception is the two 4:5 founder portraits
- Never crop vertical into wide, or wide into vertical
- Empty slots show the panel, color field, S mark and slot number. No stock photos, fake guests or invented screenshots
- Nothing launches with an empty slot. Fill it or hide its section

### No generic AI look
- No glowing borders, frosted glass, gradient text, drop shadows, icon tiles or rows of identical cards
- No small label above every heading, no count-up numbers, no fade-up on every section
- No scroll hijacking or custom cursor
- Amber (`#FFB23E`) is for "Book a call", key figures and focus rings only

### Copy
- Use `WEBSITE-COPY.md` word for word. Ask before changing or adding a claim
- No em dashes, buzzwords or placeholder text
- The studio speaks as "we." Name Hardik and Jai on About only, as equals. Never say who a client will talk to
- No prices. Never call Scufd a clipping studio
- **Sammi's growth:** her own words, "100K followers in nine months", are approved for the site (Hardik, 2026-12-21). The 1.7K to 100K+ YouTube figure stays off until she approves the case study. Never say we made "every episode" of *Social Currency*
- **Show order everywhere:** Social Currency, Take Your Time, Good Job!, then the rest (Hardik, 2026-12-26). Don't let Sammi's shows crowd out the others. *Good Job!* was six episodes with full post-production, never an ongoing client
- **Testimonials are word for word.** Written quotes never name Hardik or Jai. The client videos can. Raw transcripts never go in this repo, because it is public

### Quality
- Keyboard access, visible focus, captions, 4.5:1 text contrast, and a pause button on loops over 5 seconds
- Check every page at 1440px and 390px wide before calling it done

## Working with Hardik
- Use the `impeccable` skill for design and build work
- Show the homepage first and get approval before building the other pages
- Ask before publishing, deploying or changing the domain
