# Scufd Studio website

## See the site on this Mac
1. Open Terminal in this folder and run `npm run dev`
2. Open http://localhost:4321 in Chrome

The intro plays once per tab. To replay it as often as you like, open http://localhost:4321/?intro=1 and refresh.

## Add a video or picture
Drop the file into `Assets/media/` with its slot number first. The site picks it up by itself.

| You add | What happens |
|---|---|
| `T-01-gary-vee.mp4` | Fills slot T-01 |
| `T-01-gary-vee.jpg` | Becomes the still shown before that video plays |
| `T-01-gary-vee.srt` | Becomes its captions |
| `Assets/Show Logos/LOGO-01.png` | Run `npm run logos` to make the white copy for the logo strip |

- The four clips in slot P-06 are `P-06-1`, `P-06-2`, `P-06-3` and `P-06-4`.
- Use H.264 `.mp4` files on the site. ProRes and `.mov` files need converting first.
- Run `npm run media` to see which slots are filled and which are empty.

## Sammi's growth figure
The site shows Sammi's own words, "100K followers in nine months". The 1.7K to 100K+ YouTube figure on the case study is switched off. Once she approves the case study, change `SAMMI_FIGURE_APPROVED` to `true` in `src/data/site.ts`.

## For whoever works on the code
- Astro builds plain HTML pages. GSAP handles scroll motion. `npm run build` writes the finished site to `dist/`.
- `npm run inspect` screenshots every page at four sizes and reports layout problems. Keep `npm run dev` running while you use it.
- Hosted on Vercel, which redeploys on every push to `main`. `vercel.json` makes `/podcasts` serve `podcasts.html` (`cleanUrls`) and holds the old-site redirects. Keep internal links without `.html` or a trailing slash.
