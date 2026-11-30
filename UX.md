# UX Rules

> For AI coding agents and developers. Read this before you add or change a section, interaction, form, navigation item, state or any visitor-facing copy.
> It covers how the portfolio should **behave**. How it **looks** lives in `UI_DESIGN_CORE.md` and `UI_DESIGN_REFERENCE.md`.

## Prime directive

**The site is good when a visitor can find what they came for (who he is, what he has built, how to reach him) without help, in under two minutes, on any device.**

The case-file concept serves that goal. When a playful idea makes a fact harder to find, the fact wins.

---

## How this file fits with the others

| File or skill | Answers |
|---|---|
| `PRODUCT.md` | Who visits and why, brand, principles |
| `UX.md` (this file) | How journeys flow and behave, and how to prove they work |
| `UI_DESIGN_CORE.md`, `UI_DESIGN_REFERENCE.md` | How it looks |
| `SECURITY.md` | Privacy, headers, what may be published |
| `antislop` skills | Filter against generic AI visuals and copy |
| `impeccable` skill | Design toolbox: `shape`, `critique`, `harden`, `clarify`, `adapt` |
| `ux-validation` skill | Walk a journey as the real visitor and give a verdict |

Rules are numbered **UX-01 to UX-46**, following the numbering in the sibling projects (KNEST e-Board, DARS, OLMIS), so findings can cite them. Only the rules that apply to a one-page portfolio are written out here.

---

## 0. Process: understand, choose, work, prove, decide

1. **Understand.** Which visitor (§1), which journey (§2), on what device.
2. **Choose.** The smallest change that serves the journey, built from existing pieces.
3. **Work.** Behaviour together with appearance; every state in §5 ships with the feature.
4. **Prove.** Walk the journey with `ux-validation`. Reading JSX is not proof.
5. **Decide.** Ready, needs repair or blocked, with what was and was not verified.

---

## 1. Visitor psychology

- **UX-01 Recruiters scan, they do not read.** Title, years and current employer in the first screen, in text, not only in the animation.
- **UX-02 Partners look for proof.** Live links where they exist, and an honest reason where they do not ("Restricted board system: no public link").
- **UX-03 Founders decide on a phone.** The contact path must work one-handed at 360px.
- **UX-04 Developers reward curiosity.** Redactions, the surveillance log and "Can't resist" are for them, and are never the only way to reach a fact.

## 2. Journey map

| Journey | Visitor | Path | Done when |
|---|---|---|---|
| J1 Check seniority, get in touch | Recruiter | Hero → (Evidence) → Dispatch | Title and years read, message sent or email/LinkedIn opened |
| J2 Find proof of shipped systems | Agency partner | Hero → Case files → folder | A folder read and a live system opened |
| J3 Ask for help | Founder | Hero or nav → Engagements → Dispatch | An engagement area read, form submitted |
| J4 Size up a peer | Developer | Inventory → Off the record → GitHub | Stack and interests read, GitHub opened |
| J5 Play the file | Anyone | Hero dossier → redactions | All passages declassified, "Redact again" restores them |

Task scripts for each: `.claude/skills/ux-validation/references/task-scripts.md`.

## 3. Workflow

- **UX-12 Way back.** In-page links scroll to their section; closing a folder returns to where the visitor was, with focus on the folder.
- **UX-13 Count the cost.** Clicks and scrolls to the contact form from any section: one (nav or a CTA).
- **UX-14 Defaults are the likely answer.** The topic chips default to "Collaboration".
- **UX-15 Never ask twice.** The form asks for nothing the visitor already chose (the topic goes into the email subject automatically).

## 4. Accessibility: WCAG 2.2 AA

The baseline is in `UI_DESIGN_CORE.md` §4. In addition:

| Criterion | Here |
|---|---|
| 2.4.11 Focus Not Obscured | `scroll-padding-top` clears the fixed nav |
| 2.5.8 Target Size | 44px on coarse pointers; chips and links spaced |
| 3.3.1 / 3.3.3 Errors | Message at the field, saying how to fix it |
| 4.1.3 Status Messages | Redaction count, form failure and success are live regions |
| 2.2.2 Pause, Stop, Hide | The typewriter is decorative (`aria-hidden`, static under reduced motion); the real title is in the HTML |
| 1.4.10 Reflow | Usable at 320px and 200% zoom |

- **UX-21 Focus goes where attention goes.** Closing a folder returns focus to its button. A failed submit focuses the first invalid field. A sent message focuses the confirmation.
- **UX-22 Legible to assistive tech.** One `h1`, an `h2` per section, landmarks, named buttons, live regions, status not by colour alone.
- **UX-23 Plain language.** Short sentences, one idea each.

## 5. Feedback and states

| State | Behaviour |
|---|---|
| Redacted | Bar with hover peel; screen readers hear "Redacted:" plus the phrase |
| Partly declassified | Live count "2 of 4 declassified" |
| Fully declassified | "Declassified" stamp, button becomes "Redact again" |
| Folder opening and closing | Animated; Escape, backdrop and Close all work; reduced motion closes instantly |
| Form invalid | Messages at each field, input kept, focus on the first error |
| Form sending | Button disabled with "Transmitting…", no double submit |
| Form failed | "Transmission failed. Your message is still here…", retry possible, no `alert()` |
| Form sent | Confirmation replaces the form and takes focus; "Send another" |
| Photo missing | "Photo subject" placeholder in the same box |
| No JavaScript | All content is in the static HTML; redactions show as bars but the text is in the markup |

**Adjacent-action consistency:** after "Declassify all" the button says "Redact again"; after sending, the form is gone until "Send another".

## 6. Progressive disclosure

Folder cards show the summary; the folder holds the detail. The dossier summary is redacted as a game, but the same facts appear in plain text in the hero lede and the Evidence board, so nothing depends on playing it.

## 7. Responsive experience

- **UX-34 Complete the journey at 360px,** not just display it: open the menu, open a folder, reveal a redaction, submit the form.
- Tilts are removed on the smallest screens where they cost readability.

## 8. Usability testing personas

- **Rae (recruiter):** laptop, two minutes, never clicks a redaction.
- **Mo (agency officer):** desktop at work, wants a live government URL.
- **Fay (founder):** phone on mobile data, one hand.
- **Sam (keyboard and screen reader):** 200% zoom.
- **Riley (stress tester):** double-clicks, opens folders rapidly, goes offline mid-submit.

## 9. Micro-interactions

Feedback within 100ms. Motion explains a change (a bar lifting, a folder opening), never decorates. Reduced motion keeps the state change and drops the movement.

## 10. UX validation

Done means the `ux-validation` skill ran and:

- [ ] Journey walked in a browser at 1280 and 360px, under the production CSP
- [ ] Every state in §5 forced and seen
- [ ] Keyboard-only run: order, visibility, focus after each action
- [ ] Accessibility tree checked: one `h1`, landmarks, names, live regions
- [ ] Copy read in order: one title, consistent years and dates
- [ ] Contact form tested to the failure state without sending a real message (stub `fetch`), unless the owner approved a real send
- [ ] Verdict given, with defects, opinions and unverified items kept apart

**Severity:** Blocker (journey cannot finish, facts wrong, private data exposed, keyboard trap) · HIGH (needs guesswork, WCAG AA failure) · MEDIUM (extra effort or confusion) · LOW (polish).

**Audits:** findings go into `anti-slop/audit-NNN-YYYY-MM-DD.md`, citing the rule and severity. Fix only the numbers the owner approves.

## 11. UX brief (per task)

```text
Journey:            [J1 to J5, or new]
Visitor and device: [...]
Goal in their words:[...]
Done means:         [...]
States reachable:   [from §5]
Risk:               [a fact hidden behind a game, lost message, private data, focus lost]
Validation:         [widths, keyboard, tools]
```

## Sources

Adapted from `UX.md` in KNEST e-Board (`../knest-Eboard`), itself adapted from DARS and OLMIS and from MIT-licensed work: praeclarum/ui.md, aa-on-ai/agentic-design-system, uxkin/agent, Moddingflow/better-design; and [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
