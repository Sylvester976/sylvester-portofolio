# UI Design Core Rules

> For AI coding agents and developers (Claude Code, Junie, Codex, Cursor, etc.).
> Read this file before writing or changing any UI code.
> For case-file components, redactions, the folder dialog, responsive rules and performance, also read `UI_DESIGN_REFERENCE.md`.
> Visitors, brand and principles live in `PRODUCT.md`. How journeys flow and behave lives in `UX.md`. This file covers how it looks.

## Goal

A portfolio that is unmistakably Sylvester's: purposeful, clear, accessible and verified. Priorities, in order: **the facts are findable, the contact action is obvious, then character.**

**The case file is the brand.** Ink, manila, typewriter, rubber stamps, paperclips, redaction bars. The lifestyle and business layer sits on top of it in an editorial register. Extend these; do not introduce a third style.

---

## 1. Process (before writing UI code)

1. **Inspect what exists.** The tokens in `styles/globals.css`, the shared pieces (`SectionHead`, `Monogram`, `RedactedText`, `.btn`, `.stamp`, `.kicker`) and the section closest to what you are building. Reuse them.
2. **Know the visitor** (`PRODUCT.md`): recruiter, agency partner, founder or developer? To do what?
3. **State a design direction (3-5 lines):** visitor, purpose, which register (§3), the one distinctive choice, and what you are avoiding.
4. **Confirm scope.** New sections or changes to the look: present the direction and wait. Small, clear fixes: proceed.
5. **Use the skills in order** (`CLAUDE.md`, "UI / Styling").

**If you are running unattended:** state your assumptions in one short list at the top of your work and proceed. Never invent content (see `CLAUDE.md`, "Content rules").

---

## 2. Avoid generic AI-generated design

- No purple/blue gradients, gradient text, glowing blobs, glassmorphism (the nav's slight blur is the one exception), neumorphism or bounce easing.
- No new fonts. The four in §3 each have a job.
- No pale-grey card grids with icons in circles; no emoji as icons.
- No coloured side stripes on cards or notes (the sticky note uses tape, not a stripe).
- No rows of identical stat cards: figures sit in one hairline strip (hero facts, folder stats).
- No lorem ipsum, fake metrics, testimonials, client logos or invented hobbies.

Every effect has a reason: paper stacks and tilts say "physical file"; stamps mark status; redactions are an interaction, not decoration.

---

## 3. Design tokens

CSS custom properties in `styles/globals.css` `:root`. Components use the variables; no raw hex in components except one-off paper tints noted in the component's CSS. Add a token there and note it here.

**Case file (structure)**

| Token | Value | Use |
|---|---|---|
| `--ink` | `#1a1612` | Hero, nav, footer, card headers, the redaction bar, primary buttons |
| `--ink-2` | `#2a231c` | Hover on ink |
| `--paper` | `#f5f0e8` | Cards, folders, forms |
| `--manila` | `#ede5d0` | Section backgrounds, folder flaps |
| `--desk` | `#e8e0d0` | Page background |
| `--rule` | `#c8b89a` | Hairlines and card borders (decorative, not for text) |
| `--clip` | `#c9b99a` | Paperclips |

**Text (all at least 4.5:1 on their backgrounds, checked 30 Nov 2026)**

| Token | Value | On |
|---|---|---|
| `--text` | `#1a1612` | paper, manila, desk |
| `--text-2` | `#4a4035` | body copy on paper and manila (8:1) |
| `--muted` | `#6b6153` | labels and meta (4.6 to 5.7:1). The old `#9a8f7f` failed at 2.4 to 2.8:1: never reintroduce it |
| `--on-ink` | `#f5f0e8` | headings on ink |
| `--on-ink-2` | `#c9c3bb` | body on ink (10:1) |
| `--on-ink-muted` | `#a29d97` | labels on ink (6.7:1) |

**Signals**

| Token | Value | Use |
|---|---|---|
| `--red` | `#c0392b` | Bars, stamps, rules, focus rings; text only on paper (4.8:1) |
| `--red-text` | `#a3301f` | Small red text on manila and desk (5.6:1) |
| `--red-on-ink` | `#e2705f` | Red text on ink (5.8:1) |
| `--green` / `--blue` / `--amber` | `#1a5a2a` / `#1a4a6b` / `#8a5a00` | Status: live / in production / in development |
| `--brass` | `#c9a66b` | Business accent **on ink only** (7.8:1) |
| `--brass-text` | `#7a5c2b` | Brass text on paper (5.5:1) |
| `--highlight` | `rgba(192,57,43,.13)` | Left behind under a revealed redaction |

**Type: two registers**

| Family | Variable | Register and job |
|---|---|---|
| Special Elite | `--font-typewriter` | Case file: section titles, folder titles, dossier fields, stamps |
| Courier Prime | `--font-mono` | Case file: labels, meta, tags, buttons, form fields |
| DM Sans | `--font-sans` | Body copy and ledes |
| Fraunces | `--font-serif` | Lifestyle and business: the hero name, Engagements, Off the record, the calling card, the nav brand |

The case-file register is uppercase mono labels with wide tracking. The editorial register is sentence-case serif, often italic for decks and quotes. Do not mix them inside one component except where the hero intentionally pairs a serif name with the typed dossier.

**Brass is the business colour and red is the case-file colour.** Engagements uses brass on ink; everything else uses red.

**Minimum sizes:** 11px for uppercase mono labels, 13px for mono body, 14px for sans body, 16px in form fields (prevents iOS zoom).

---

## 4. Accessibility (non-negotiable)

Target **WCAG 2.2 AA**.

- Semantic HTML first: one `h1` (the name), `h2` per section, `dl` for label/value pairs, `ol` for sequences, native `<dialog>` for folders.
- Everything works by keyboard. Skip link first. Visible focus (`--red`, or `--brass` on ink). Nothing hidden under the fixed nav (`scroll-padding-top`).
- Contrast: use the text tokens in §3 only.
- Every input has a `<label>`; errors use `aria-invalid` and `aria-describedby`; input is kept on failure.
- Meaningful images have alt text; decorative ones (tape, paperclips, corner flash) are `aria-hidden`.
- Respect `prefers-reduced-motion` (global rule in `globals.css`; the typewriter goes static; folders close without animation).
- Touch targets at least 44px on coarse pointers. Nothing essential depends on hover.
- Status is never colour alone: folder status has a label and a mark shape; "in training" skills have dashed edges and their own group.

---

## 5. States and content

- Design every reachable state: redacted / partly / fully declassified; folder opening / open / closing; form idle / invalid / sending / failed / sent; photo missing (fallback text); no JavaScript (all content still in the HTML).
- One name per concept: case files (not projects), Dispatch (the contact section), Engagements, Off the record, Inventory.
- One title everywhere: Senior ICT Officer. Years of experience come from `lib/experience.js`.
- Dates as `June 2022`; years of experience as `4+ years`.

---

## 6. Responsive

Mobile first. Test at **360, 768, 1024 and 1280px** minimum. No horizontal overflow (the timeline is the one deliberate horizontal scroller, and it becomes vertical under 640px). Nav collapses to a menu under 1081px. Tilts and paper stacks are removed under 420px.

---

## 7. Stack notes

```text
Framework:      Next.js 16, pages router, getStaticProps; build with webpack (CSP, see SECURITY.md §4)
Styling:        CSS Modules per component + tokens and shared classes in styles/globals.css
Fonts:          next/font/google in pages/_app.js (self-hosted), exposed as CSS variables on .app
Images:         next/image for the photo; icons generated from public/logo.svg (npm run icons)
Shared pieces:  SectionHead, Monogram, RedactedText, Typewriter, .btn (--ink/--paper/--ghost/--ghost-ink),
                .stamp, .kicker, .sr-only, .skip-link, .section (--paper/--manila/--ink), .container
Hydration:      never read the clock, window or storage during render; useToday() for dates
```

---

## 8. Verification (required before saying "done")

1. `npm run build && npm start` (production headers on).
2. In the browser (Claude in Chrome): check the changed sections at 1280px; confirm React hydrated (the typewriter cycles) and the console has no CSP errors.
3. For 360, 768 and 1024: Chrome window resizing may not work when the window is maximized. Use headless Chrome with DevTools device emulation (`Emulation.setDeviceMetricsOverride`) and check `scrollWidth === innerWidth`, then look at the screenshots.
4. Keyboard pass; redactions by click, tap, Enter and Space; folder open, Escape, backdrop, focus return.
5. Run the `web-design-guidelines` audit on changed files, the antislop Delivery Gate, then `ux-validation`.

**If browser tooling is unavailable, say so** and list what remains unchecked.

### Completion report

What changed, the design decisions, widths checked, checks run, and anything unverified.

---

## 9. Per-task brief

```text
Build:              [section / component]
Visitor & device:   [recruiter on a laptop / founder on a phone / ...]
Their goal:         [what they need]
Register:           [case file / lifestyle-business]
Reuse:              [tokens, shared pieces]
States:             [from §5]
Avoid:              [...]
```

## 10. Final checklist

- [ ] Existing tokens and shared pieces reused; no new raw hex in components
- [ ] Register chosen on purpose; no new fonts
- [ ] No generic AI-design shortcuts; every effect has a reason
- [ ] WCAG 2.2 AA: keyboard, focus, contrast tokens, labels, reduced motion, 44px targets
- [ ] All reachable states designed
- [ ] Checked at 360 / 768 / 1024 / 1280, hydrated under the CSP, console clean
- [ ] Facts match the CV; nothing invented
