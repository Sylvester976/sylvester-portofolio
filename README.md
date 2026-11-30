<div align="center">

<img src="public/logo.svg" alt="SO monogram" width="72"/>

# Sylvester Otieno · Portfolio

**Case file ICT-001-SO.** Senior ICT Officer, Digital Products & Services,
State Department for ICT & Digital Economy, Kenya.

[sylvester-otieno.com](https://sylvester-otieno.com) ·
[LinkedIn](https://www.linkedin.com/in/sylvester-otieno/) ·
[GitHub](https://github.com/Sylvester976)

</div>

---

A one-page portfolio presented as a declassified case file: a personnel dossier with redactions
to reveal, an evidence board, case-file folders for each system, an inventory of tools, and a
lifestyle and business layer ("Engagements" and "Off the record").

## Stack

| Part | Choice |
|---|---|
| Framework | Next.js 16 (pages router, static generation), React 19 |
| Styling | CSS Modules + design tokens in `styles/globals.css` |
| Fonts | Special Elite, Courier Prime, DM Sans, Fraunces via `next/font` (self-hosted at build) |
| Contact | Formspree (the browser posts directly; no server of ours) |
| Build | `next build --webpack` (keeps the Content Security Policy strict; see `SECURITY.md` §4) |

## Run it

Prerequisites: Node.js 20.9 or newer (developed on Node 24), npm.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build with security headers, http://localhost:3000
npm run lint
npm run icons                # rebuild favicons and the share card from public/logo.svg
```

## Environment variables

All optional and all public (`NEXT_PUBLIC_*` is compiled into the browser bundle). Copy
`.env.example` to `.env.local` to override.

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://sylvester-otieno.com` | Canonical URL, Open Graph and JSON-LD |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | the current form | Where the Dispatch form posts |

## Editing content

Everything a visitor reads lives in `data/`:

| File | Holds |
|---|---|
| `data/profile.json` | Name, title, unit, links, the hero lede, the redacted summary (`[[phrase]]` marks a redaction), bio, capabilities, credentials, timeline, field notes, `engagements`, `offTheRecord` |
| `data/projects.json` | The case files: status (`live`, `production`, `development`, `enterprise`), brief, technical dossier, stats, tags, live URL or internal note |
| `data/skills.json` | Inventory groups and their tags (`learning: true` marks the in-training group) |

Years of experience are computed from `profile.careerStart` (`2022-06`, Futuristic Ltd) to the
visitor's current date, so they never go stale. To change the photo, replace
`public/images/photo.jpg` with a 3:4 image and strip its metadata first (`SECURITY.md` §5).

## Project structure

```text
pages/        index.js, _app.js (fonts), _document.js (icons, theme colour), 404.js
components/   Nav, Hero, EvidenceBoard, CaseFiles, FolderModal, Skills, Engagements,
              OffTheRecord, Contact, Footer + SectionHead, Monogram, RedactedText, Typewriter
data/         profile.json, projects.json, skills.json
lib/          site.js, experience.js, useToday.js, redaction.js
styles/       globals.css
public/       logo.svg, favicon.ico/.svg, apple-touch-icon.png, icon-192/512.png, og-image.png,
              site.webmanifest, robots.txt, sitemap.xml, images/photo.jpg
scripts/      generate-icons.mjs
.claude/      agent skills (antislop, impeccable, ux-validation, web-design-guidelines,
              vercel-react-best-practices, system-design-docs) and settings
```

## Security

No secrets, no trackers, no server endpoints. Every response carries a strict CSP and the usual
hardening headers (`next.config.mjs`). Details, rules for publishing content about government
systems, and the PR checklist are in [`SECURITY.md`](SECURITY.md).

## Deploy

Vercel (or any host that runs `next start`) applies the headers from `next.config.mjs`. A static
export would need the same headers configured at the host. After deploying, check the response
headers and that the page hydrates (the designation types itself) with no CSP errors in the console.

Owner actions in the Formspree dashboard: restrict the form to the site's domain and keep spam
filtering on. On GitHub: turn on Dependabot alerts and secret scanning.

## Project docs

| File | Covers |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) / [`AGENTS.md`](AGENTS.md) | Rules for AI agents and developers: commits, checks, content rules |
| [`PRODUCT.md`](PRODUCT.md) | Visitors, purpose, brand, principles |
| [`UX.md`](UX.md) | Journeys, states, accessibility, UX validation |
| [`UI_DESIGN_CORE.md`](UI_DESIGN_CORE.md) | Tokens, the two type registers, accessibility, verification |
| [`UI_DESIGN_REFERENCE.md`](UI_DESIGN_REFERENCE.md) | Case-file components, redactions, the folder dialog, responsive patterns |
| [`SECURITY.md`](SECURITY.md) | Secrets, headers, privacy, what may be published |
