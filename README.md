# Tejashvi Raj — Electronics Engineering Portfolio

Next.js 15 (App Router, static export) · Tailwind CSS · Framer Motion · TypeScript. No runtime backend: the build produces a plain static site in `out/`.

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
```
## Build & preview
```bash
npm run build        # writes the static site to ./out
npx serve out        # preview the production build
```
## Deploy
* **Vercel / Netlify / Cloudflare Pages** – import the repo; build command `npm run build`, output directory `out`.
* **GitHub Pages** – set `NEXT_PUBLIC_BASE_PATH=/<repo-name>` (omit for a `<user>.github.io` repo) and `NEXT_PUBLIC_SITE_URL=https://<user>.github.io` before `npm run build`, then publish `out/`.
* Set `NEXT_PUBLIC_SITE_URL` to your real domain so the sitemap, canonical URLs and Open Graph tags are correct.

## Editing content (everything is data-driven)
| What | File |
|---|---|
| Name, links, résumé path, **confidentiality switches** | `src/data/site.ts` |
| Projects & case studies (add a project = add an object) | `src/data/projects.ts` |
| PCB Design Lab boards & images | `src/data/pcbLab.ts` |
| Experience, skills, engineering logs | `src/data/experience.ts`, `skills.ts`, `logs.ts` |
| Images (pre-optimised WebP) | `public/images/**` |
| Résumé PDF | `public/resume/Tejashvi_Raj_Resume.pdf` |

A case-study section only renders if its data exists, so there are no empty placeholder blocks.

## Confidentiality (Seisou Labs board) — review before publishing
`src/data/site.ts → disclosure` hides material site-wide with one flag each:
* `boardPhotos` – the photographs of the vendor-manufactured board (silkscreen reads "SEISOU PCB BOARD V1.2").
* `layoutRender` – copper-layer render generated from `Seisou_Labs_PCBBoard_V1.2.kicad_pcb` (shows full routing).
* `conceptRender` – the AI-assisted enclosure concept from the product deck.

Not published anywhere on the site: the schematic, ESP32 GPIO pin map, netlist, Gerbers, the Seisou logo/office imagery from the deck.

## Regenerating the layout render
`seisouLayout.json` was produced from the `.kicad_pcb` by a small Python script (kept in `tools/render_layout.py`):
`python3 tools/render_layout.py board.kicad_pcb src/data/seisouLayout.json`
