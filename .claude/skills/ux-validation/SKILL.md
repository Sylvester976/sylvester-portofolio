---
name: ux-validation
description: "Walk a portfolio visitor journey the way its real visitor would and return a ready / needs repair / blocked verdict. Use after building or changing a section, interaction (redactions, case-file folders, navigation), form or state, before calling that UI work done; and whenever asked to usability-test, run a UX review or cognitive walkthrough, or check whether a recruiter, a government or agency partner, a founder or a fellow developer can actually find what they came for. The rules come from UX.md; this skill is the procedure."
allowed-tools: Read Write Edit Glob Grep Bash
---

# ux-validation

Working code is not proof of good UX. This skill checks one thing: **can the person this is for find what they came for, the way they expected, without help?**

The rules live in `UX.md` at the project root. Cite them by number (`UX-15`) in every finding.

## Where it fits

| Check | Question it answers |
|---|---|
| `web-design-guidelines` | Does the code follow the interface rules (accessibility, focus, forms, motion, copy), line by line? |
| antislop Delivery Gate | Is the UI free of generic AI patterns and functionally complete? |
| `impeccable critique` | How does this surface score as design (heuristics, personas, craft)? |
| **ux-validation** | Can the visitor complete their journey, end to end? |

For a change to a journey, run the `web-design-guidelines` audit, the antislop Delivery Gate and this walk, in that order. They do not replace each other.

## Scale

- **Copy or spacing in one section:** step 6's copy read on that section only.
- **A changed interaction, form or state:** steps 1 to 7 on the journey that contains it.
- **A new section or reshaped journey:** everything, plus a real-visitor test plan (step 8).

---

## 1. Load the rules and the journey

Read `UX.md` in full, the Visitors section of `PRODUCT.md` and §3 of `SECURITY.md`. Find the journey in the `UX.md` §2 journey map. If the change does not belong to any journey there, say so: either the map is missing a journey (propose adding it) or the change serves no one.

## 2. Write the task script

Use the matching script in [references/task-scripts.md](references/task-scripts.md), or write one in its format:

```text
Visitor:            who, on what device, arriving from where
Start:              the URL or state they begin from
Goal:               in the visitor's own words, never a button label
Done when:          what they see when they have succeeded
Force:              the states to make happen on the way (UX.md §5)
Watch for:          the risks this journey carries
```

## 3. Prepare a safe environment

- **Local only.** `npm run build && npm start` (production headers and CSP apply) or `npm run dev`. Never load-test or fuzz the live domain.
- **The contact form posts to a real inbox.** Walk it up to the submit button, force validation errors, and test the failure path offline. **Ask the owner before sending a real submission.** Never put a real person's details in a test message; use a `.test` email.
- **Browser.** Load the `claude-in-chrome` skill and use its tools. If no browser is available, say so at the top of the report and mark every rendered check below as unverified. Reading code is not a walkthrough.
- **No dialogs.** The site must never call `alert()`, `confirm()` or `prompt()`; they also block browser automation.

## 4. Walk the journey

Follow the script as the visitor. At every step record what they see, what they must decide, what they type and what they click, then ask the four walkthrough questions:

1. Will they be trying to do this step now?
2. Will they notice the control that does it?
3. Will they connect that control with what they want?
4. After acting, will they see that it worked and what comes next?

A "no" is a finding. Count scrolls to the goal, clicks, decisions and typed fields (UX-13).

## 5. Break it

| State | How to force it here |
|---|---|
| Validation error | Submit the form empty and with an invalid email; input is kept and focus moves to the first error (UX-21) |
| Failed request | Go offline, then submit; the message survives and a retry exists; no `alert()` |
| Slow load | Throttle the network; fonts swap without layout jump, the hero photo has a fixed box |
| Interrupted | Double-click submit; open and close a folder fast; press Escape mid-animation |
| Reduced motion | Emulate `prefers-reduced-motion: reduce`: typewriter is static, folders and redactions still open and close |
| Long content | The longest project title and tag list; 320px width; 200% zoom |
| Redactions | Click, tap and keyboard (Enter, Space) each bar; "Declassify all" and back; the completion stamp appears once |
| Way back | Closing a folder returns focus to the card that opened it; the URL hash and Back button behave (UX-46) |

## 6. Check access and fit

- **Keyboard only.** Tab, Shift+Tab, Enter, Space and Escape through the whole page. Skip link first; focus visible, in order, never hidden under the fixed nav (WCAG 2.4.11), and placed per UX-21 after each action.
- **Assistive tech semantics.** Read the accessibility tree (`read_page`): page title, one `h1`, landmarks, button names, dialog name, live regions. Say plainly that this is not a screen-reader test.
- **Sizes.** 360, 768, 1024 and 1280px; 200% zoom. At 360, complete the task, do not just look at it (UX-34).
- **Copy read.** Every heading, label, button, hint and error in order. One name per concept; consistent facts (title, dates, years of experience) everywhere they appear.
- **Persona lenses.** Re-run the riskiest steps as the `UX.md` §8 personas that apply.

## 7. Verdict and report

Keep three lists apart:

- **Defects:** a rule broken. Each with the rule (`UX-xx`, the WCAG criterion or the `SECURITY.md` rule), severity (Blocker, HIGH, MEDIUM, LOW from `UX.md` §10), `file:line`, and the fix.
- **Opinions:** judgment calls, ranked by visitor impact, left for the owner to decide.
- **Unverified:** what could not be checked and why.

Then the verdict: **ready** (no Blocker or HIGH open), **needs repair**, or **blocked**. Never promote an opinion to a defect to sound certain; never soften a Blocker.

```text
Journey:   [name] as [visitor], [widths checked]
Cost:      [scrolls / clicks / decisions / typed fields], before → after if changed
Verdict:   ready | needs repair | blocked
Defects:   numbered, most severe first
Opinions:  ranked
Unverified: list, or "none"
Real users: tested / not tested
```

**During your own build:** fix defects within the task's scope, then re-walk the steps they touched. **Auditing existing UI:** write the findings to the next `anti-slop/audit-NNN-YYYY-MM-DD.md` and fix only the numbers the owner approves.

## 8. Plan the real-visitor test (new or reshaped sections)

Five people per audience (a recruiter, an agency partner, a founder, a developer), think-aloud, no coaching: "You have two minutes; decide whether to contact him and how." Record task success, time to the contact action, and what they remember afterwards. Hand the plan to the owner; do not claim the test happened.

## 9. Feed the rules

If a finding repeats an earlier audit's finding, or the owner makes a UX decision during the review, propose recording it in `UX.md`. Ask before editing `UX.md`.
