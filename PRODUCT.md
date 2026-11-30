# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (pages router, static generation) + React 19, CSS Modules with design tokens, fonts self-hosted through `next/font`. Contact form posts to Formspree. Built with webpack for a strict CSP.

## Visitors

**Recruiters and hiring panels:** arrive from LinkedIn or the CV link, on a laptop, with two minutes. They need the current title, years of experience and proof of shipped systems, then a way to get in touch.

**Government and agency partners (MDAs):** officers at ministries, counties, departments and agencies weighing a collaboration. They look for live government systems, the stack behind them and a sense of how engagements run.

**Founders and the startup ecosystem:** often on a phone, arriving from a talk, an event or a shared link. They want to know whether Sylvester can mentor, advise or speak, and how to start a conversation.

**Developers and peers:** arrive from GitHub. They read the inventory, what he is learning and the off-the-record section.

## Product Purpose

One page that shows who Sylvester is professionally (the case file: dossier, evidence, case files, inventory), how to work with him (engagements) and who he is as a person (off the record), and that ends in one clear contact action.

## Positioning

A government engineer's portfolio that does not look like a template: the work presented as a declassified case file, with an editorial lifestyle and business layer. Serious about security and public service, light about itself.

## Brand Commitments

- **Name:** Sylvester Otieno (short), Sylvester Otieno Nyabenge (full, in the dossier and footer).
- **Title:** Senior ICT Officer, Digital Products & Services, State Department for ICT & Digital Economy. One title everywhere it appears.
- **Mark:** the "SO" monogram on ink with a red redaction-bar rule (`public/logo.svg`). Do not redraw it; regenerate icons with `npm run icons`.
- **Two registers:** the case file (ink, manila, typewriter and mono, red) and the lifestyle/business layer (editorial serif, brass on ink). Details in `UI_DESIGN_CORE.md` §3.
- **Voice:** plain and exact, with dry case-file humour in labels ("Off the record", "Can't resist"). No hype, no exclamation marks, no invented facts. Humour is always at the file's expense, never his: no label that could read as a real flaw, risk or complaint about him (e.g. "Known weakness", "Liabilities").
- **Never:** government logos, the Coat of Arms or client marks on this site; it is a personal site, not an official one.

## Evidence on Hand

- The CV (`Sylvester_Otieno_CV.pdf` at the repo root, not committed): titles, dates, skills, certifications.
- LinkedIn: linkedin.com/in/sylvester-otieno. GitHub: github.com/Sylvester976.
- Sibling repos for project facts: `../knest-Eboard`, `../digitization` (DARS), `../devhub-repo` (the codebase behind Devlink).

## Product Principles

1. **Every fact is checkable.** Titles, dates and systems match the CV and LinkedIn. Years of experience are computed, never typed.
2. **The joke never hides the content.** Redactions are a game on top of real text: screen readers, search engines and "Declassify all" all reach it.
3. **Public brief only.** Internal systems are described by purpose and stack, never by infrastructure.
4. **One clear next step.** Every section leads towards the case files or the dispatch form.
