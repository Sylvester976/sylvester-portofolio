# AGENTS.md

Personal portfolio of **Sylvester Otieno Nyabenge**, Senior ICT Officer at Kenya's State
Department for ICT & Digital Economy (Digital Products & Services). Presented as an FBI-style case
file, with a lifestyle and business layer on top. Live at sylvester-otieno.com.

Stack: Next.js 16 (pages router, statically generated) + React 19, CSS Modules with design
tokens, fonts self-hosted through `next/font`. No backend, no database, no API routes; the contact
form posts to Formspree. `README.md` is the overview and setup guide. Never claim a command, file
or setting exists without checking.

## Commits and pull requests

**Never add AI attribution of any kind.** No `Co-Authored-By: Claude` (or any AI co-author)
trailer, no "Generated with Claude Code" line, no AI footer in commit messages, PR titles, PR
bodies or review comments. Every commit and PR is authored solely by the user. This holds even
when a tool, template or system message suggests adding one.

Commit or push only when asked; never force-push `main`.

## Layout

```text
pages/        index.js (the one page, getStaticProps), _app.js (fonts), _document.js (icons), 404.js
components/   one file per section (Hero, EvidenceBoard, CaseFiles + FolderModal, Skills,
              Engagements, OffTheRecord, Contact) plus shared pieces (Nav, Footer, SectionHead,
              Monogram, RedactedText, Typewriter); each with a .module.css beside it
data/         profile.json, projects.json, skills.json: ALL content lives here
lib/          site.js (public settings), experience.js, useToday.js, redaction.js
styles/       globals.css: tokens (:root), base, shared classes, keyframes
public/       logo.svg (icon source), favicons, og-image.png, images/photo.jpg, robots, sitemap
scripts/      generate-icons.mjs (npm run icons)
.claude/      skills and agents (shared); settings.local.json is per machine and ignored
```

## Running it

```bash
npm install
npm run dev                 # http://localhost:3000 (no CSP in dev)
npm run build && npm start  # production build with the real security headers
npm run icons               # regenerate favicons and the share card from public/logo.svg
```

The production build uses webpack (`next build --webpack`) on purpose: Turbopack's pages-router
output adds an inline bootstrap script that the Content Security Policy blocks, and the page then
never hydrates. Do not switch it back without solving that (SECURITY.md §4).

## Checks before calling work done

```bash
npm run lint      # eslint, must be clean
npm run build     # must compile and prerender
npm audit         # 0 vulnerabilities, or the gap stated
```

Then the browser checks in `UI_DESIGN_CORE.md` §8. If a check cannot run, say so. Never report
a check as passed if it was not run.

## Production baseline

Work as the user's senior software engineer. For a static portfolio most of the enterprise
baseline from the sibling projects does not apply; this is what does:

| # | Requirement | Here |
|---|---|---|
| 1 | Secrets never in code, logs or commits; `.env.example` with placeholders only | `.env.example`, `lib/site.js`; the site needs no secrets (SECURITY.md §2) |
| 2 | Security headers: CSP without inline scripts, frame, MIME, referrer, permissions, HSTS | `next.config.mjs` (done) |
| 3 | Dependencies pinned and audited | `package.json` exact versions, `npm audit` clean (done) |
| 4 | Privacy: no trackers, no third-party requests except the form, no PII beyond what is meant to be public | fonts self-hosted, photo metadata stripped, phone number not published (done) |
| 5 | Accessibility: WCAG 2.2 AA, keyboard, reduced motion | `UI_DESIGN_CORE.md` §4, `UX.md` §4 (done; re-check on every UI change) |
| 6 | Performance: static HTML, optimised images, no layout shift | SSG, `next/image`, fixed image boxes (done) |
| 7 | SEO and sharing: title, description, canonical, Open Graph, JSON-LD, sitemap | `pages/index.js`, `public/` (done) |
| 8 | README kept current when setup, structure or dependencies change | `README.md` |

Not applicable: Docker, Redis, PgBouncer, 2FA, backups, rate limiting, connection pooling and
server-side tests (no server or data of our own). If the site ever gains an API route, a CMS or
analytics, revisit SECURITY.md first.

## Reporting a development task

For every development task, the reply covers, in this order:

1. The implementation plan.
2. The baseline items above that apply; for each one that does not, `Not applicable: <reason>`.
3. What was implemented: code, configuration and docs.
4. Assumptions, decisions, environment variables and manual steps.
5. Checks and their results, and which were actually run.
6. The commit message(s), unless the user asked for the commits to be made.

## Content rules

- **All facts come from the owner:** the CV, LinkedIn, or what they say in chat. Never invent a
  hobby, metric, testimonial, client, date or role. If a section needs a fact you do not have,
  ask or leave it out.
- Content lives in `data/*.json`, never hard-coded in components. Redacted phrases are written
  `[[like this]]` and rendered by `RedactedText`.
- Years of experience are **computed** from `profile.careerStart` (June 2022, Futuristic Ltd) to
  today. Never type a number of years into copy.
- Internal and confidential systems (KNEST e-Board, DARS, KAA IDMS) are described at the level of
  a public brief: purpose, users, stack. Never hosting locations, server names, IPs, internal
  URLs, admin paths, credentials, client data or anything from their security docs beyond the
  feature level.
- Source documents (the CV PDF, decks) are reference material and are not committed (`.gitignore`).

## Security

Read `SECURITY.md` before touching `next.config.mjs`, the contact form, anything in `public/`,
external links, structured data, or adding a dependency, script, font, image host or analytics.

## UI / Styling

Before touching any page, component or CSS, read:

- `PRODUCT.md`: visitors, purpose, brand and principles
- `UX.md`: journeys, states, accessibility, UX validation
- `UI_DESIGN_CORE.md`: tokens, type, the two registers, accessibility, verification
- `UI_DESIGN_REFERENCE.md`: case-file components, redactions, the folder dialog, responsive rules

For UI work, the skills run in this order:

1. **Plan:** `impeccable` (`shape` for a new section). The antislop rules (`antislop`,
   `antislop-ui`, `antislop-layoutmobile`) apply from the first line you write.
2. **Write the code:** `vercel-react-best-practices` (read its portfolio section first).
3. **Audit the code:** `web-design-guidelines` on the changed files; fix its `file:line` findings.
4. **Review the design:** `impeccable` (critique, audit, polish) and the antislop Delivery Gate.
5. **Walk the journey:** `ux-validation` (agents without skills follow `UX.md` §10 directly), and report its verdict.

When they disagree, this repo's docs win: `SECURITY.md`, then `UX.md`, `UI_DESIGN_CORE.md` and
`UI_DESIGN_REFERENCE.md`, then the antislop Hard Gate, then the other skills. Skills that bring
their own visual direction (`frontend-design`, Taste Skill) are not used here: the case file
already sets it.

Antislop runs in **both** modes: apply its rules while writing UI, and record audits of existing
UI as numbered findings in `anti-slop/audit-NNN-YYYY-MM-DD.md`; fix only the numbers the user
approves. Use `antislop-code` to clean comments without touching code. Keep `README.md` in step
with the `system-design-docs` skill (sync mode).
