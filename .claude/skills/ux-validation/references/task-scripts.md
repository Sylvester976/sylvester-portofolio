# Task scripts: portfolio visitor journeys

One script per journey in `UX.md` §2. Use them as written, or copy the format for a new journey.

---

## J1. Recruiter: "Is he senior enough, and how do I reach him?"

```text
Visitor:    a recruiter or hiring panel member, laptop, arriving from LinkedIn or the CV link
Start:      / (top of the page)
Goal:       "Confirm his current role and years of experience, then get in touch."
Done when:  they have read "Senior ICT Officer", the years of experience, and reached the contact form or email
Force:      200% zoom; keyboard only; reduced motion (the typewriter must still show the title)
Watch for:  title or years differing between the hero, the evidence board, the footer and the page <title>;
            the designation only readable mid-animation; no visible way to contact from the first screen
```

## J2. Agency partner: "Has he shipped systems like ours?"

```text
Visitor:    an officer at a ministry, county or agency (MDA), desktop at work
Start:      / then "Case files"
Goal:       "Find a live government system he built and see what it runs on."
Done when:  a folder is open, its brief and technical dossier read, and the live system link visible (or the
            reason it is internal)
Force:      open and close three folders quickly; Escape; click the backdrop; keyboard-only open
Watch for:  focus lost after closing; background scrolling under the folder; a folder that will not close
            with reduced motion; internal or confidential detail on an internal system (SECURITY.md §3)
```

## J3. Founder or startup: "Can he help us, and on what terms?"

```text
Visitor:    a founder on a phone, 360px, arriving from a talk or a WhatsApp link
Start:      / then "Engagements"
Goal:       "See what kind of help he offers and start a conversation."
Done when:  an engagement area read and the contact form reached with its subject pre-understood
Force:      360px; slow 3G; the form's validation and offline failure
Watch for:  horizontal scroll; targets under 44px; a form that loses the message on failure
```

## J4. Developer or peer: "What does he work with, and is he curious?"

```text
Visitor:    a developer, desktop, arriving from GitHub
Start:      / then "Inventory" and "Off the record"
Goal:       "See his stack, what he is learning and what he cares about."
Done when:  the inventory and the off-the-record section read; GitHub link found
Force:      keyboard; 1280px and 768px
Watch for:  learning items not distinguishable from active skills without colour (UX-22)
```

## J5. Curious visitor: "What is behind the redactions?"

```text
Visitor:    anyone, on touch and on keyboard
Start:      the hero dossier card
Goal:       "Reveal the redacted words."
Done when:  every bar is revealed, the "Declassified" stamp shows, and "Redact again" restores them
Force:      tap each bar on a phone; Enter and Space on each; "Declassify all"; reduced motion; let the
            typewriter run while clicking (the bars must not lose clicks while it types)
Watch for:  a click that does nothing; bars that overflow the card at 360px instead of wrapping;
            focus ring hidden; the stamp re-animating on every render
```
