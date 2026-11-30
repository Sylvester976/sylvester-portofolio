# UI Design Reference

> Detail for specific components. Rules and tokens are in `UI_DESIGN_CORE.md`; behaviour in `UX.md`.

## 1. Page structure

| # | Section | id | Background | Register |
|---|---|---|---|---|
| 01 | Dossier (hero) | `s-hero` | ink | both: serif name, typed dossier card |
| 02 | Evidence board | `s-about` | manila | case file |
| 03 | Case files | `s-projects` | paper | case file |
| 04 | Inventory | `s-skills` | manila | case file |
| 05 | Engagements | `s-business` | ink + brass | business |
| 06 | Off the record | `s-life` | paper | lifestyle |
| 07 | Dispatch | `s-contact` | manila | case file |

Sections alternate backgrounds and are separated by a 4px ink rule (red on ink sections). Each opens with `SectionHead` (`07 —` number, typewriter title, uppercase mono sub-line). Nav links mirror this list (`components/Nav.jsx`, `SECTIONS`).

## 2. Case-file components

- **Card with clip** (Evidence board): paper body, ink header bar with an uppercase label and an `EV-00x` id, a wire paperclip over the top edge.
- **Sticky note** (Field notes): pale yellow, tape strip on top, slight tilt. Never a coloured side stripe.
- **Folder** (Case files): tab with the case number, flap with the operation name, a 6px stripe in the project's `color`, paperclip, paper body. The whole folder is clickable through a stretched `<button>` ("Open file"); hover lifts it 4px.
- **Status mark:** label plus shape. Live = filled dot (green), In production = filled dot (blue), In development = hollow dot with dashed border (amber), Enterprise = square (red).
- **Luggage tag** (Inventory): eyelet stub plus label, rotated by the item's `rot`. "In training" tags are dashed with red ink.
- **Stamp:** typewriter, double or solid border in red, rotated a few degrees. Used for availability, interests and "Declassified".
- **Tape:** translucent yellow strip, `aria-hidden`.

## 3. Redactions

`components/RedactedText.jsx`. Content marks redacted phrases as `[[like this]]`.

- Each bar is a `span` with `role="button"`, `tabIndex=0`, `aria-pressed` and Enter/Space handling. It is not a `<button>`, because buttons cannot wrap across lines, and a redaction on a phone must.
- Visual: two background layers. The ink bar sits on top of a red highlighter. Revealing shrinks the ink layer to 0 from the right in 0.6s, then the text fades in red. `box-decoration-break: clone` gives each wrapped line its own bar.
- Hover peels the bar back to 93%, as an invitation. Focus shows a red ring.
- With `controls`: "Declassify all" / "Redact again", a live count ("2 of 4 declassified"), and a "Declassified" stamp once everything is revealed.
- The text is always in the DOM: screen readers hear "Redacted: …" plus the phrase, and search engines index it.
- **Never define a component inside another component's render** (the original bug): the typewriter re-renders every 35 to 75ms, React remounted the inner `Redact` each time, and clicks split across two DOM nodes were lost. Fast-changing state lives in its own small component (`Typewriter`).

## 4. The folder dialog

`components/FolderModal.jsx`, a native `<dialog>` opened with `showModal()`.

- The browser provides the focus trap, inert background and Escape. `cancel` is intercepted to play the close animation, then `close()` runs; a 450ms timer closes it anyway if `animationend` never fires.
- Reduced motion closes immediately.
- Backdrop click: the dialog fills the viewport, so a click whose target is the dialog itself is outside the folder.
- Focus returns to the "Open file" button that opened it. Page scroll is locked with `html:has(dialog[open])`.
- Content: tab and flap, title (`h2`, labels the dialog), brief and technical dossier as `dl`, stats strip, tags, then either "View live system" (new tab, `noopener noreferrer`) or the exhibit number with the reason there is no public link.

## 5. Engagements (business register)

- Ink background, brass accent, Fraunces headings.
- **Ledger:** numbered rows (`01` to `04` in brass serif), title, body, deliverables in mono brass. Hairline rules between rows. Not cards.
- **Calling card:** paper card with a brass top edge, monogram, full name, title in brass-text, unit, three links. Slight tilt. Sticky beside the ledger on desktop.
- **Open to:** outlined brass chips. **Process:** four steps on a brass rule, 2×2 below desktop.

## 6. Off the record (lifestyle register)

- A magazine clipping (off-white `#fbf8f2`, tape at both corners, slight tilt): kicker, serif headline, italic deck, two-column story with a red drop cap, pull quote under a heavy ink rule.
- **Surveillance log:** time and entry pairs in an ink-headed card. Times come only from the owner's own words.
- **Facts strip:** hairline-ruled `dl`; one value may be a single redaction joke.
- **Interests:** red stamps, alternating tilt.

## 7. Motion

| Motion | Duration | Purpose |
|---|---|---|
| Redaction wipe | 0.6s in-out | Shows the bar lifting off the text |
| Declassified stamp | 0.45s | Rewards finishing the game, once per reveal |
| Folder open / close | 0.5s / 0.3s | A file coming out of and going back into the drawer |
| Flap lift, doc slide | 0.6s, 0.45s staggered | The folder opening |
| Folder hover lift | 0.25s | Shows the folder is clickable |
| Typewriter | 35 to 75ms per character | The designation being typed |

Everything collapses to near-instant under `prefers-reduced-motion`.

## 8. Responsive patterns

- Hero: two columns at 960px and wider, intro then dossier when stacked.
- Grids use `repeat(auto-fit|auto-fill, minmax(min(100%, Npx), 1fr))` so nothing overflows at 320px.
- Evidence board is 2×2 plus the wide timeline; the timeline scrolls sideways above 640px and stacks vertically below.
- Folder dialog: label/value rows stack under 520px.
- Contact: name and email side by side when there is room; topic chips wrap.

## 9. Imagery and assets

- The portrait: `public/images/photo.jpg`, 720×960, metadata stripped, shown through `next/image` at 96×128 with `priority`.
- The monogram: `public/logo.svg` is the source; `components/Monogram.jsx` repeats its geometry; `npm run icons` builds `favicon.ico`, `favicon.svg`, the Apple and Android icons and `og-image.png`.
- No stock photos, no client logos, no government emblems.

## 10. Performance

- Static HTML from `getStaticProps`; JavaScript only hydrates.
- Self-hosted fonts with `display: swap`; photo under 40KB.
- No layout shift: fixed photo box, typewriter has a minimum height, fonts have fallbacks.
