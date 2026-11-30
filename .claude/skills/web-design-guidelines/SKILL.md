---
name: web-design-guidelines
description: "Audit the portfolio's UI code (components/, pages/, styles/) against Vercel's Web Interface Guidelines and report terse file:line findings: accessibility, focus, forms, animation, typography, content, images, performance, navigation, touch, locale and copy. Use after writing or changing a component or page and before the antislop Delivery Gate and ux-validation, and whenever asked to review UI code, check accessibility in code, or audit a component."
---

# Web Interface Guidelines audit (Sylvester Otieno portfolio)

The rules are in `references/command.md`, copied unchanged from vercel-labs/web-interface-guidelines
at commit `434b7f91364665f2f733b310ec54809bf8f37937` (MIT, `references/LICENSE`). Read it before each review and do not
fetch rules from the network. Review the files you were asked to review; when none are named,
review the files changed under `components/`, `pages/` and `styles/`. Report in the
`file:line` format the rules file sets out.

## Overrides for this repository

The portfolio's own docs win where they differ (`UI_DESIGN_CORE.md`, `UX.md`, `SECURITY.md`):

- **Case-file voice:** section labels and stamps are UPPERCASE monospace by design (a typed dossier);
  headings, buttons and body copy are sentence case.
- **Contrast is WCAG 2.2 AA** (4.5:1 text, 3:1 non-text), not APCA. **Touch targets 44px.**
- **Plain CSS Modules and tokens** (`styles/globals.css` `:root`): read Tailwind examples
  (`focus-visible:ring-*`, `truncate`, `min-w-0`) as their CSS equivalents.
- **Light (paper) theme only, with dark ink sections:** skip "Dark Mode & Theming"; `theme-color` is the ink `#1a1612`.
- **Next.js pages router with static generation:** "Hydration Safety" applies. Anything that depends on
  the clock, the viewport or browser storage renders a stable server value first and updates in an effect.
- **No third-party origins** beyond Formspree (the CSP in `next.config.mjs`): no `preconnect` to CDNs;
  fonts are self-hosted through `next/font`.
- **Dates:** `Intl` with `en-GB` and `Africa/Nairobi`.

## Where it fits

Code audit first (this skill), then the design and slop review (`impeccable`, the antislop
Delivery Gate), then the journey walk (`ux-validation`). Fix findings in the change itself.
