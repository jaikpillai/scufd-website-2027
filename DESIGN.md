---
name: Scufd Studio
description: Post-production for podcasts and live shows. A dark, editorial site that opens on a cut and ends at dawn.
colors:
  night: "#0A0A0C"
  night-raised: "#141418"
  night-line: "#2A2A31"
  white: "#FFFFFF"
  fog: "#A6A6B0"
  daybreak: "#FFB23E"
  ember: "#F0532D"
  rose: "#D9487F"
  indigo: "#3F3BC9"
  sky: "#A9CDF7"
typography:
  display:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  data:
    fontFamily: "Geist Mono, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  media: "16px"
  media-phone: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 3.4vw, 48px)"
  grid-gap: "clamp(12px, 1.7vw, 24px)"
  section: "clamp(96px, 12vw, 176px)"
components:
  button-primary:
    backgroundColor: "{colors.daybreak}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night}"
  button-secondary:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "52px"
---

<!-- SEED: established with the user before implementation. Re-run /impeccable document once there is code, to record the real values. -->

# Design System: Scufd Studio

**Status: direction accepted on 2026-12-20, when Hardik asked to move on to the build. He requested no changes to the proposal. No website code has been written yet.** See Decisions and Open Items at the end.

## In plain English

**The idea: the cut.** The Scufd S is sliced by one slash at about 54 degrees. Cutting is also what the studio does. So that one slash becomes the site's signature: it opens the intro, reveals every video, fills the buttons and carries you from page to page.

**The mood: overnight.** US clients send a recording in the evening and wake up to finished work. The homepage follows that night. It opens in near-black, picks up dusk and deep-blue color through the middle, and finishes in morning light at "Let's talk about your show."

**What you'll see**
1. The screen opens on pure black. Grains gather into the S, it sharpens, the screen splits along the slash and the hero is already playing behind it. This takes 2.3 seconds and happens once per session.
2. One large headline over your footage, with two buttons and a strip of show logos.
3. Big, confident type and very little text. Your videos are the brightest thing on the dark sections.
4. Calm scrolling. Each section makes one move, then holds still.

**What each reference contributed**
| Reference | You liked | What we take | What we leave |
|---|---|---|---|
| Metro Media House | Copy tone, structure | Short headlines, two-button hero, logo strip, numbered service panels, case study order | One-page "Explore" menu, typed intro, space artwork, page-at-a-time scrolling |
| Morez | Visuals, typography, vibe | Geist type family, soft blurred color fields inside rounded panels, the shift from dark to light | Smileys, doodles, falling symbols, spinning badges, its five-color palette |
| Askane | Transitions, dark editorial feel, pacing | Near-black ground, words coming into focus, long breathing space, slow confident easing | Italic serif accents, glowing borders, the statue and lens, its very long sideways-scrolling section |

## Overview

**Creative North Star: "The Overnight Cut"**

A viewer should remember two things an hour later: the S slicing open, and a page that went from night to morning. Everything else stays quiet so the client work can lead.

The scene that sets the theme: a host or producer opens the link from an email, on a laptop in the evening or on a phone between meetings, and needs to judge video quality in seconds. Video looks best on a dark ground. The ending turns light because the promise is finished work by morning.

**Key characteristics**
- One angle, taken from the logo, used for every reveal
- Large, tight sans-serif headlines with short supporting text
- Color appears in whole fields, never as small sprinkles or glows
- Real footage in two shapes: 16:9 and 9:16
- One focal animation per section at most

## Colors

A night palette that warms toward dawn.

### Primary
- **Daybreak** (#FFB23E): "Book a call" on dark sections, key figures and focus rings. Nothing else.

### Color fields
Large, soft blurs inside panels, in the way Morez uses color. Ours run through one night.
- **Ember** (#F0532D) and **Rose** (#D9487F): dusk. The Podcasts panel and page.
- **Indigo** (#3F3BC9): the middle of the night. The Live Shows panel and page.
- **Sky** (#A9CDF7) with **Daybreak**: morning. The closing section of every page.

### Neutral
- **Night** (#0A0A0C): page ground
- **Night Raised** (#141418): panels, open questions, video controls
- **Night Line** (#2A2A31): dividers
- **White** (#FFFFFF): headlines
- **Fog** (#A6A6B0): supporting text, and the softer second half of the homepage headline

### Named rules
**The One Button Rule.** Only "Book a call" is Daybreak. If two amber buttons are visible at once, one is wrong. On the morning section, where amber would disappear, the button turns Night with white text.

**The Field Rule.** Color fills a whole panel or stays out. No glowing edges and no gradient text.

**The Readable Field Rule.** White text is safe on Night and Indigo (7.8:1). On Ember (3.5:1) and Rose (4.1:1) it isn't safe for small text, so small text there is Night, or sits where the field has faded into black.

## Typography

**Display and body:** Geist. **Data:** Geist Mono. Both are free to use commercially and are the exact families on Morez. We set the headlines tighter (Morez uses -1px at 82px) so they feel closer to Metro's 120px Helvetica.

### Hierarchy
- **Display** (600, 40 to 96px, line height 1, tracking -0.04em): one per page, the H1.
- **Headline** (600, 36 to 76px, line height 1.04): one per section.
- **Title** (600, 22 to 30px): panel names, steps, questions.
- **Body** (400, 18px, line height 1.55): 60 characters wide at most.
- **Data** (Geist Mono, 14px): real information only, such as show, guest and running time.

The homepage headline is long. At 1440px it sits on three lines, with "that need to look as good as they sound." in Fog. On a 390px phone it runs five or six lines at 40px, and both buttons still need to fit on the first screen. The build must check this.

**The Real Data Rule.** Mono type appears only where there is something to measure or label. It is never decoration above a heading.

## Layout

- **Grid:** 12 columns on desktop, 6 on tablet, 4 on phones. Two-column sections use the shared widths in `global.css` (`--c3`, `--c5`, `--c7`), so edges match on every page. Pictures side by side end on the same line. Content stops at 1440px wide. Media can run to the screen edge.
- **Spacing:** 96 to 176px between sections. Headings sit closer to their own content than to the section above.
- **Rhythm:** a full, busy section is followed by a quiet one. No two neighboring sections share a layout.
- **Breakpoints:** 640, 1024 and 1440px.
- **Alignment:** left by default. Only the closing section is centered.

### Media slots
Every video or image sits in a numbered slot that matches `ASSET-CHECKLIST.md`.

| Shape | Use | Desktop size | Phone |
|---|---|---|---|
| 16:9 | Hero, episodes, testimonials, case study stills, the process video | 6 to 12 columns, or full width | Full width |
| 9:16 | Teasers, clips, live-show pieces, phone hero | 3 to 4 columns, up to 78% of screen height | 72% of screen width, with the next one peeking in |
| 4:5 | Two founder portraits only | 4 columns each | Side by side |

Never crop a vertical teaser into a wide frame, or the reverse. **Five of your seven confirmed teasers are YouTube Shorts and two are Instagram Reels, so plan for all seven to be vertical.** The desktop hero therefore needs its own 16:9 cut (slot H-01).

**Before your files arrive:** an empty slot shows a Night Raised panel, a soft color field, the S mark and its slot number. No stock photos and no invented guests. The site doesn't launch with an empty slot: it either gets filled or its section is hidden.

## Elevation & Depth

Flat. Depth comes from Night against Night Raised, and from footage. There are no drop shadows. The header turns solid Night after the hero, so there is no frosted glass.

## Shapes

- **Media and panels:** 16px corners, 12px on phones
- **Buttons:** full pill
- **The slash:** about 54 degrees from horizontal, rising to the right, measured from the logo. It shows only while something is moving. Finished sections have straight edges.

### The S mark
- File: `Assets/scufd-mark.svg`. Transparent, with two separate pieces: the body and the foot. It takes whatever color it's given.
- Redrawn from your PNG with clean lines and curves. It matches the original to 99.5%.
- White on Night, Night on morning. Never placed in a circle, outlined, stretched or rotated.

## Components

### Buttons
- **Primary:** Daybreak pill, Night text, 52px tall. On hover, white wipes across at the slash angle in 240ms. On press it shrinks to 98%.
- **Secondary:** thin white outline, white text. On hover it fills white with the same wipe.
- **Focus:** 2px Daybreak ring with a 3px gap (Night ring on the morning section).
- **Phones:** no hover wipe. The press response stays.

### Header
S mark left, four links, "Book a call" right. Transparent over the hero and solid Night after it. It hides when you scroll down and returns when you scroll up. The phone menu is full screen with large links.

### Teaser player
A row of 9:16 tiles. The active one is full size and the others sit smaller and dimmer. Tiles play silently when active. A click restarts the teaser with sound. Controls: play, sound, full screen and captions. Show, guest and running time sit beneath in mono. You move through it by swipe, trackpad, arrow keys or visible arrows.

### Service panel
A tall rounded panel with a color field, number, headline, one line of text and a media slot. The whole panel is clickable. Hover starts the video. Neither panel changes size.

### Figures
Very large numbers in Daybreak with a plain label. They appear complete. They never count up, because a half-counted number is a wrong number.

### Questions
Full-width rows with thin dividers. A plus turns into a minus. Opens in 240ms. All answers are in the page for search engines.

### Video controls
Every silent loop longer than five seconds has a visible pause button. Nothing plays sound until someone asks for it.

## Motion

### The intro
**Inspired by your X post.** It contains two videos. The first shows a solid white mark breaking into fine grains, drifting as loose shapes, then settling and sharpening again over about 5.7 seconds. The second shows a two-piece mark sliding along a diagonal, with the moving part completed in roughly 0.6 seconds. We use the second half of the first video, then the diagonal from the second. Both are saved in `references/intro/`.

![Intro storyboard](references/intro/scufd-intro-storyboard.png)

| Time | What you see | Detail |
|---|---|---|
| 0.00 to 0.15s | Pure black (`#000`). Nothing else. The S is completely hidden. | The clock starts on the first frame the browser draws, so the motion never starts partway through |
| 0.15 to 1.00s | Fine white grains fade up from nothing and gather into the S. The body forms first and the foot follows. | About 6,000 grains on desktop and 2,500 on phones, placed from the real logo shape. The foot starts 110ms later. Slows as it lands. |
| 1.00 to 1.18s | The grains sharpen into the solid S. | Cross-fade to the SVG |
| 1.18 to 1.42s | The S holds still, white on black. | The brand moment |
| 1.42 to 2.10s | The black splits along the slash and the halves slide apart. The hero is already playing. The S shrinks into its place in the header. | 680ms, `cubic-bezier(.76, 0, .24, 1)` |
| 1.64 to 2.30s | The headline rises into place, then the text and buttons. | 570 to 600ms each, `cubic-bezier(.16, 1, .3, 1)` |
| **2.30s** | **Finished. Everything is usable.** | Agreed range: 2.2 to 2.4 seconds |

**Timing set by Hardik on 2026-12-20 after seeing v1. It replaces the earlier 1.5 second version and its 1.6 second limit. Don't shorten it back.** The storyboard picture shows the right order, but its time labels are from the earlier version. This table wins.

**Rules**
- Plays only on the homepage, once per session, remembered with `sessionStorage`. A new browser tab counts as a new session.
- `/?intro=1` replays it on every load, for testing. It ignores `sessionStorage` only. Reduced motion and links to a section still skip it.
- Any click, key press, tap or scroll skips to the hero in 150ms.
- The check happens before the first paint, so repeat visits never flash black.
- The hero is real content underneath the cover. If anything fails, a timer removes the cover at 2.39 seconds.
- Skipped when someone arrives at a link to a specific section, when storage is blocked, or when their device asks for reduced motion.

### Three moves, used everywhere else
| Move | Used for | Values |
|---|---|---|
| **Cut** | Videos and images entering. The slash wipes across from the lower left. | 800ms, `cubic-bezier(.76, 0, .24, 1)`, once, when 20% is visible |
| **Rise** | The main heading of a section. Lines rise 24px from behind an edge. | 600ms, `cubic-bezier(.16, 1, .3, 1)`, 70ms between lines, once |
| **Focus** | Words sharpen from blurred to clear as you scroll. | Tied to scroll. **Used once on the whole site,** on "The first minute sells the next sixty." |

### Smaller responses
| Action | Response | Time |
|---|---|---|
| Press | Shrinks to 98% | 120ms |
| Button hover | Slash wipe | 240ms |
| Questions, menus | Open with a soft stop and close faster | 240ms in, 160ms out |
| Page to page | Slash wipe, with the S staying still in the header | 420ms. Browsers without support change page normally |
| Logo strip | Slow drift, pauses on hover or focus. Logos rest at 48% and rise to full white on hover, focus or press, in 140ms. Each opens that show's page | One loop per 60 seconds |
| Color fields | Barely visible drift, only on screen | 20 seconds |

### Pacing
- One focal move per section. Body text, lists and reviews don't animate.
- Nothing replays when you scroll back up.
- Scrolling stays native. Askane uses a smooth-scroll library and Metro moves a page at a time. Both take control away from the visitor, and we don't need either.

### Reduced motion
No intro, wipes, drift or blur. Content appears in place with a 150ms fade at most. Videos show a still frame with a play button.

## Page Blueprints

Section numbers match `WEBSITE-COPY.md`. Copy there is final and this file doesn't change it.

### Home
| Section | What it looks like | Motion | Slots |
|---|---|---|---|
| 1.1 Hero | Full screen. Footage fills an inset rounded panel with a 16px margin. Headline bottom left, text and buttons beneath. On phones the vertical cut fills the screen. | Intro, then Rise | H-01, H-02 |
| 1.2 Shows | Single strip of white logos under the hero, visible on the first screen. Sized by eye, not to one height, on one centre line. Nickolas Natali Show is set in Geist | Slow drift | LOGO-01 to 07 |
| 1.3 Teasers | Headline alone in a lot of black space, then the teaser row at full width. Gary Vee first, then two teasers per show taking turns: Social Currency, Take Your Time, Good Job! | Focus, then Cut on the row | T-01, T-06, T-08, T-02, T-07, T-09 |
| 1.4 Services | Two equal panels, 6 columns each. Podcasts in dusk, Live Shows in indigo. Each has a 16:9 slot along the bottom, the same size and level with the other. | Cut, 110ms apart | S-01, S-02 |
| 1.5 Case study | Edge-to-edge still. Three very large figures across the bottom. Sammi's video opens from the same still. | Cut | C-01, R-01 |
| 1.6 Reviews | Two 16:9 videos of unequal size, each with the client's quote beneath, then three written quotes in a staggered column | None | R-02, R-03 |
| 1.7 How it works | Process video on the left stays in view while three steps pass on the right. Stacked on phones. | Cut on the video | V-01 |
| 1.8 Questions | Heading and button left, questions right | Open and close only | None |
| 1.9 Close | Night gives way to a full screen of Sky and Daybreak. Centered headline in Night, one dark button. | Background shifts as you scroll in | None |

### Podcasts (dusk)
| Section | What it looks like | Slots |
|---|---|---|
| 2.1 Hero | Same frame as Home, with a finished episode playing. "300+ podcast episodes edited" sits by the buttons. | P-01 |
| 2.2 What's included | Uneven grid of six. The teaser tile is double width. | P-02 to P-07 |
| 2.2b Good Job! | Text left, two vertical teasers right. Stacked on phones | T-08, T-09 |
| 2.3 Add-ons | Three plain text columns with dividers | None |
| 2.4 One team | Type only, very large, on black | None |
| 2.5 First episode | The page's one full-bleed dusk field. The boldest color moment on the site. | None |
| 2.6 Who it's for | One large statement with three lines | None |
| 2.7 Client video | Full-width player | R-02 |
| 2.8 to 2.9 | Questions, then morning close | None |

### Live Shows (indigo)
| Section | What it looks like | Slots |
|---|---|---|
| 3.1 Hero | A 16:9 broadcast in the center. Finished vertical pieces slide out from behind it along the slash. | L-01, L-02 to L-06 |
| 3.2 SCN | Two very large figures beside the broadcast and its pieces | L-01 to L-06 |
| 3.3 What you get | Three tiles: reel, graphic, captions | L-02, L-07, L-03 |
| 3.4 How it works | A line running from evening to morning. Its color changes from indigo to Daybreak as you scroll. | None |
| 3.5 to 3.7 | Text sections, kept quiet | None |
| 3.8 Close | Morning close | None |

**Signature of this page:** one broadcast becoming many pieces. It has to use a real broadcast and the real pieces made from it.

### Work
Large stills at varied widths in the approved order, each with show, format and one line. Hover or tap plays a preview. "Also worked with" is a plain list of names. Names link to their show page or case study, except JODcast and The Breadwinners, which are plain text. Slots W-01 to W-06.

### Show pages
One template for eight shows. Not used for the two with case studies, or for JODcast and The Breadwinners. Show name at full size, host beneath. Overview and plain text links on 5 columns, one 16:9 slot on 7. Then "Our part" as a divided list, and a quiet button back to Work. No big closing section and no motion of their own. Slots W-02 to W-09. A page still reads well with its slot hidden.

### Case studies
Full-width still with the headline bottom left, figures beneath, then problem, work, result. Social Currency places four teasers beside "What we did" (T-01, T-03, T-04, T-05). Nickolas Natali fits one screen plus two clips (N-01, N-02).

### About
Team photo edge to edge with the headline over it. One narrow column of story. Two founder portraits, identical in size, crop and text length. Slots A-01 to A-03.

### Book a call
The calmest page. Text left, calendar right, logo only in the header. No video and no color field. On phones the headline and first line come first, then the calendar.

## Quality Floor

- **Contrast:** body text at least 4.5:1. Text over footage always sits on a dark overlay, checked against the brightest frame.
- **Keyboard:** everything works without a mouse, including the teaser row.
- **Captions:** on every video that has speech.
- **Speed:** main content visible within 2.5 seconds on a phone. The hero loads as a still first and the video follows. Other videos load as they come near.
- **Phones:** one video plays at a time. Buttons are at least 44px tall.
- **Without JavaScript:** all text, images and links still appear.

## Do's and Don'ts

### Do:
- **Do** let client footage be the brightest thing on a dark section.
- **Do** use the 54 degree slash for every reveal, and only while something moves.
- **Do** keep Daybreak for "Book a call" and key figures.
- **Do** name the show and guest beside every teaser.
- **Do** give both founders identical treatment.

### Don't:
- **Don't** add glowing borders, frosted glass, gradient text or drop shadows.
- **Don't** put small labels above every heading.
- **Don't** animate numbers, body text or reviews.
- **Don't** take over scrolling or replace the cursor.
- **Don't** use stock footage, or imply a guest is a client.
- **Don't** reuse wording, artwork or code from the reference sites.

## Reference Measurements

Captured live on 2026-12-20 at 1440x900 and 390x844. Screenshots are in `references/`.

| | Metro Media House | Morez | Askane |
|---|---|---|---|
| **Type** | Helvetica Neue 500. Hero 120px, line height 0.96, tracking -5.76px | Geist 600, hero 82px, tracking -1px. Geist Mono 17px for body text | Figtree 500, hero 90px, tracking -1.8px. Instrument Serif accents |
| **Color** | #000 and #FFF, with one accent per service | Black and white, with #EB5F69, #BC80BB, #669ACA, #96C594, #F9C763 | #0B0A0D ground, #F3F1EE text, orange to pink accent |
| **Rhythm** | One screen plus footer. Everything else opens in a layer | 7,562px. Black, then a pale gradient and white, then black | 18,720px. Its services section alone is 8,763px |
| **Main easing** | `cubic-bezier(.2, .7, .1, 1)` | `cubic-bezier(.25, 1, .33, 1)` | `cubic-bezier(.2, .8, .2, 1)` |
| **Load** | The logo's pieces slide in, then a 3x3 grid clears from 820ms. Headline words follow 210ms apart | Color field drifts on a 12 second loop | Blur of 10px and 28px rise, in steps from 100 to 950ms |
| **Scroll** | Page-at-a-time inside its layers. Panels wipe open over 1s, 110ms apart | Little scroll animation found. Scrolling text loops at 30s | Lenis smoothing at 0.1. Words go from blurred to sharp over 700ms. Items fade over 900ms, 90ms apart. Services pinned sideways |
| **Hover** | Button label rolls up over 500ms | Cards lift 4px. Icon slides over 450ms | Project name colors and a round preview follows the pointer. 350ms |

## Decisions and Open Items

### Asked for by Hardik
- References: Metro Media House for copy tone and structure, Morez for visuals, typography and vibe, Askane for transitions, dark editorial feel and pacing
- The homepage opens on the S mark alone, without the white circle, as a clean transparent SVG
- Intro inspired by the X video, opening on a dead-black frame and finished in 2.3 seconds (2.2 to 2.4), once per session through `sessionStorage`
- Realistic 16:9 and 9:16 media slots, with client imagery added later
- Show order everywhere: Social Currency, Take Your Time, Good Job!, then the rest (Hardik, 2026-12-26)
- Gary Vee's teaser first. Just For Today last among the featured shows. Nickolas Natali Show moved to "Also worked with" (Hardik, 2026-12-21)
- The studio leads. Hardik and Jai appear on About only, as equals
- Homepage headline as written in `WEBSITE-COPY.md`

### Proposed in this file and accepted without changes
- The 54 degree cut as the site's signature
- The night-to-morning color story
- Daybreak amber for "Book a call"
- Geist and Geist Mono
- The intro storyboard (its original 1.50 second timing was later replaced by 2.3 seconds)
- Native scrolling, with no smooth-scroll library

### Still open
| Item | Until it's settled |
|---|---|
| Framework and hosting | Propose one in plain English before building. Hardik must never need to code |
| Shorter homepage headline, "Post-production for podcasts and live shows." | Suggested, never answered. Use the full headline |
| Sammi's growth figure | "100K followers in nine months" is live, in her words. The 1.7K to 100K+ YouTube figure waits for her approval of the case study |
| Whether clients can publish a sample episode they didn't pay for | Doesn't affect the site. Belongs in the pricing email |
| All client media | Use labeled empty slots, as described under Media slots |
