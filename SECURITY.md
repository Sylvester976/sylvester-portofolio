# Security

> For the owner, developers and AI coding agents. Read this before touching `next.config.mjs`,
> the contact form, anything in `public/` or `data/`, external links, structured data, or adding a
> dependency, script, font, image host or analytics.
>
> **Status (30 Nov 2026):** everything below marked *(done)* is built. The structure follows
> `SECURITY.md` in the sibling project KNEST e-Board, scaled down to a static site.

## Reporting a vulnerability

Do **not** open a public issue about a vulnerability. Email the owner (address on the site) with
what you found, how to reproduce it and what it exposes. Reports are fixed before details are shared.

---

## 1. What we protect

| Asset | Why it matters |
|---|---|
| The owner's personal data | Name, email, photo and employer are public on purpose; phone number, home location, device details and anything else are not |
| The owner's reputation and employer's trust | The site names government clients and systems; it must not leak their internals or look like an official government site |
| Visitors | No tracking, no third-party requests beyond the form, no way for the site to be framed or abused |
| Messages sent through the form | Go to Formspree and the owner's inbox only |
| The deploy and the domain | A compromised dependency or leaked token could deface the site |

## 2. Secrets

The site **has no secrets** and must stay that way.

- `NEXT_PUBLIC_*` values are compiled into the browser bundle. Treat everything in `lib/site.js`
  and `.env.example` as public. *(done)*
- The Formspree endpoint is public by design. Protection lives in the Formspree dashboard: restrict
  submissions to the site's domain and keep spam filtering on (manual step for the owner).
- Never commit `.env*` files (only `.env.example`), keys, certificates, deploy tokens or exports
  from other projects. `.gitignore` covers them. *(done)*
- Source documents (the CV PDF, decks) stay out of git. *(done)*
- If a secret is ever committed: rotate it first, then remove it from history.

## 3. Content about government systems

The case files describe real government and enterprise systems. Publish **the public brief only**:

- Allowed: purpose, users in general terms, features at the level a press release would use, the
  technology stack, public URLs that are already live.
- Never: hosting providers or locations, server names, IPs, internal or staging URLs, admin paths,
  database names, credentials, screenshots with real records, threat models, security control
  details beyond "two-step sign-in" level, or anything marked confidential in the source repos.
- Before adding an internal system (KNEST e-Board, DARS, KAA IDMS and the like), the owner confirms
  it may be named.
- No government emblems, the Coat of Arms or client logos: this is a personal site.

## 4. Browser security *(done)*

Set for every response in `next.config.mjs`:

| Header | Value and reason |
|---|---|
| `Content-Security-Policy` | `default-src 'self'`; `script-src 'self'` (no inline or third-party scripts); `style-src 'self' 'unsafe-inline'` (React and `next/image` write style attributes); `img-src 'self' data: blob:`; `font-src 'self'`; `connect-src` and `form-action` add only `https://formspree.io`; `object-src 'none'`; `base-uri 'self'`; `frame-ancestors 'none'`; `upgrade-insecure-requests` |
| `X-Frame-Options` | `DENY` (older browsers) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | camera, microphone, geolocation, payment, USB and Topics off |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Strict-Transport-Security` | two years, include subdomains (production only) |
| `X-Powered-By` | removed (`poweredByHeader: false`) |

Rules that keep the CSP working:

- **Build with webpack** (`next build --webpack`). Turbopack's pages-router output adds an inline
  bootstrap script; `script-src 'self'` blocks it and the page never hydrates. Verified in the
  browser on 30 Nov 2026.
- The only inline `<script>` elements allowed are non-executable: `application/ld+json` (with `<`
  escaped) and Next's `__NEXT_DATA__` JSON.
- Fonts come from `next/font` (self-hosted at build). Never add a `<link>` to Google Fonts or a CDN.
- A new outside origin (analytics, embeds, image host) means a CSP change, a privacy review and an
  update to this table.
- Headers apply with `next start` and on Vercel. A static export or another host must set the
  same headers itself.

## 5. Privacy *(done)*

- No analytics, trackers or cookies. If analytics is ever added, it must be privacy-friendly,
  cookieless and listed here.
- `data/profile.json` ships to the browser in full: put nothing in it that should not be public.
  The phone number was removed for this reason.
- Photos are resized and **stripped of EXIF metadata** (device, time, location) before they go in
  `public/`. Check any new image: `node -e "require('sharp')('file.jpg').metadata().then(m=>console.log(!!m.exif))"`.
- Structured data (`application/ld+json`) holds public facts only: name, title, employer, city,
  links.
- Anything placed in `public/` is downloadable by anyone, including a CV. Review it for phone
  numbers and other personal details first.

## 6. The contact form *(done)*

- Posts JSON straight to Formspree; there is no server of ours in the path.
- Client-side validation with length limits (name 100, email 254, subject 150, message 5000).
- Hidden honeypot field (`_gotcha`); a filled honeypot is dropped silently.
- No `alert()`; failures keep the visitor's message and offer a retry.
- Never echo submitted values into the page as HTML.

## 7. Links and markup *(done)*

- External links use `target="_blank"` with `rel="noopener noreferrer"`.
- No `dangerouslySetInnerHTML` except the JSON-LD block, which escapes `<`.
- No `innerHTML` writes; image fallbacks are rendered by React state.

## 8. Dependencies and supply chain *(done)*

- Exact versions in `package.json`; `package-lock.json` committed.
- `npm audit` clean before every deploy. 30 Nov 2026: Next 16.1.6 → 16.4.6 and `npm audit fix`
  took the count from 21 (1 critical, 10 high) to 0.
- Unused packages removed (Tailwind, PostCSS config) and the unused `/api/hello` route deleted, so
  the site has no server endpoints.
- New dependencies need a reason; prefer the platform.
- Recommended for the GitHub repo (owner action): Dependabot alerts and security updates, secret
  scanning and push protection.

## 9. Repository hygiene *(done)*

- `.idea/`, `.vscode/` and other editor folders are ignored. Checked 30 Nov 2026: `.idea` was never
  committed and is not on GitHub.
- Agent tooling under `.claude/` is shared; `.claude/settings.local.json` is per machine and ignored.

## 10. Pull request checklist

- [ ] No secrets, tokens or `.env` files; nothing private added to `data/` or `public/`
- [ ] New images stripped of metadata
- [ ] Internal systems described at public-brief level only (§3)
- [ ] No new outside origin, or the CSP and §4 updated with a reason
- [ ] No inline executable scripts; production build hydrates with the CSP on
- [ ] `npm run lint`, `npm run build` and `npm audit` clean

**For agents:** never weaken a header to make something work, never add a tracker or third-party
script, never publish personal details the owner has not put on the site, and say plainly when a
control is not built.
