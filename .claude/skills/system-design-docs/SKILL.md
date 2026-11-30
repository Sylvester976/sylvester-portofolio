---
name: system-design-docs
description: Write or refresh system design documentation from a product brief or from the codebase. Use when the user asks for a system design, architecture doc, high-level or detailed design, database design suggestions, API/service boundaries, scaling plan or infrastructure recommendations, or says "update the docs / README / architecture" after a change. In the portfolio repo it also keeps README.md, SECURITY.md and CLAUDE.md/AGENTS.md in sync with the code.
---

# System design docs

Two modes. Pick by what you have:

- **Brief mode:** the user gives a product brief (or a rough idea) and wants a design. Produce the full document from the template.
- **Sync mode:** a codebase exists and something changed. Update the existing docs so they match the code. In the portfolio repo this is the usual case. For a section that is not built yet, use brief mode with `PRODUCT.md` and `SECURITY.md` as the brief.

Both modes end with the same output shape, in `references/template.md`:
- **Brief:** what the product does, the end goal, core features, expected users and traffic, technical constraints.
- **Design:** high-level architecture, detailed design, database design, API and service boundaries, scaling, infrastructure recommendations, open decisions.

## Ground rules

1. **Facts come from evidence.** Every claim about the system cites where it comes from (a file, setting, migration, command or measured figure). Read the code before you describe it.
2. **Never invent numbers.** Traffic, user counts, budgets and SLAs that aren't in the code or given by the user are marked **(assumption)**, with a note on how to measure them. Put them in Open decisions.
3. **Recommend for the team that runs it.** Size the advice to the stated team, budget and constraints. Say what *not* to do as well (for example "no Kubernetes for a one-server, small-team system").
4. **Respect hard constraints.** Data residency, law (e.g. Kenya's Data Protection Act 2019), accessibility standards and existing platform choices beat fashionable architecture.
5. **Date and source every doc.** Start with an italic line: when, from which commit or branch, and what it was derived from. When a section is superseded, correct it and add a dated note; don't silently delete history that other docs cite.
6. **Diagrams in Mermaid**, checked against the code (status names, app names, flows). One diagram per idea.
7. **Plain, direct writing.** Short sentences, tables for comparisons, no filler. Follow the repo's writing style if it has one.

## Brief mode

1. Collect the brief. If any of these are missing, ask once in a single short message, then proceed with marked assumptions:
   - what the product does, and for whom;
   - the end goal (what success looks like);
   - core features (must-haves first);
   - expected users and traffic (accounts, concurrent users, peaks, growth, read/write mix);
   - technical constraints (team size and skills, budget, hosting, data residency, compliance, existing systems, deadlines).
2. Choose the simplest architecture that meets the peak load and the constraints. Default to a modular monolith plus a database plus a background worker. Split out services only for a separate scaling need **and** a separate owner.
3. Fill every section of `references/template.md`. For each recommendation, give the trigger that would make the next step necessary ("add X when Y exceeds Z").
4. Write to `docs/system-design.md` (or the path the user names), and link it from the docs index and README.

## Sync mode (existing codebase)

1. **Find what changed.** Run `git log --oneline <last doc commit>..HEAD` and `git diff --stat`, and read the PR descriptions. Note the date of the newest doc update.
2. **Gather facts, don't guess:**
   - pages and sections: `pages/*.js`, the section components in `components/` and their order in `pages/index.js`;
   - content: `data/profile.json`, `data/projects.json`, `data/skills.json` (counts and fields);
   - settings and env vars: `next.config.mjs`, `lib/site.js`, `.env.example`;
   - outside services: the contact form endpoint (Formspree), fonts (`next/font`, self-hosted at build), the CSP origins;
   - deploy facts: `package.json` scripts, `public/robots.txt`, `public/sitemap.xml`, the hosting target named in README.
   (Paths are the planned layout in `AGENTS.md`; confirm each one exists before citing it.)
3. **Update each affected doc**, using the map below. Fix stale statements in place, with a dated note.
4. **Check before finishing:**
   - Mermaid status names and app names match the code;
   - every file path and setting you mention exists (grep it);
   - internal links and anchors resolve;
   - figures are either measured (with the source) or marked as assumptions.
5. **Report** which docs changed, what was corrected, and what remains assumed or open.

### Which change touches which doc (portfolio repo)

| Change | Update |
|---|---|
| New section, component or page | README "Project structure"; `CLAUDE.md` / `AGENTS.md` layout |
| New or changed project, role, skill or CV fact | `data/*.json` only (content lives there, never hard-coded in components); README "Editing content" if the shape changes |
| Security header, CSP origin, form endpoint, outside service | `SECURITY.md` (the matching section); `next.config.mjs`; README "Security" |
| Setting or env var | README "Environment variables" and `.env.example` (placeholders only, never real values) |
| Deploy target, domain or build step | README "Deploy"; `public/robots.txt`, `public/sitemap.xml`, the canonical URL in `lib/site.js` |
| Token, font or shared component | `UI_DESIGN_CORE.md` §3 and §7 (not this skill's job, but flag it) |

Source documents (the CV, any `.docx`, `.pptx`, `.pdf`, `.xlsx`) are inputs, not docs to edit, and are not committed.

## Output checklist

- [ ] Every brief field is present: given, derived from code, or marked as an assumption.
- [ ] Architecture diagram shows people, the system's parts, data stores, outside services and trust boundaries.
- [ ] Database section names the main table groups and gives prioritised, triggered suggestions.
- [ ] API section separates internal module boundaries from external contracts.
- [ ] Scaling section lists the steps cheapest-first and names the real blockers.
- [ ] Infrastructure section is split into "now", "next" and "not recommended".
- [ ] Open decisions have owners.
- [ ] No secrets, real keys or passwords in any doc.
