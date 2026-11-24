# GroupToDo UX redesign: implementation spec

Decided 2026-11-24 in `docs/ux/ux-redesign-review.html` (findings and mockups
live there). Branch `ux-redesign`.

Goal: a calm Microsoft To Do replacement on day one that grows into a power
outliner with presentations, through progressive disclosure and management by
exception.

Follow CLAUDE.md for every change: one issue each (show title and body first),
test first, help topic + LANG catalog, What's new animation for new GUI,
version bump + CHANGELOG. The review's mockups count as approved for the chosen
versions; wording not shown there still needs mockups. Add new rules to
`docs/ux/principles.md` (e.g. "a place arrives with its reason").

## Order

1. Tasks, capture & toolbars (V2)
2. Default view & management by exception (V2)
3. Left-hand menu (V2)
4. Progressive disclosure mechanics (V3)
5. Switching from Microsoft To Do (V2)

## 1. Tasks, capture & toolbars · V2 Balanced

- `addRow(view)` at the top of Next, Projects, a project page and a context
  page; the task lands in the list in view.
- Top bar: Back, Forward, one wide "Search or go to… /", Help. Drop the
  capture field; N focuses the add row of the current view (or Today's inbox
  from anywhere else). Quick capture to the inbox from anywhere must stay.
- Rows: `.tick` · `.chip.ctx` · title; a meta line only for exceptions;
  project on hover, focus or Review mode.
- A click on the title opens `showTaskDetail` in `#pagePane`; Escape closes.
- Switch: at most 3 readings, the rest under ⋯.

## 2. Default view & management by exception · V2 Balanced

- New `needsYou()` from the GTD scanners: overdue, waiting past follow-up,
  stale active project, `reviewDue()`. Shown only when non-empty.
- Today head: date · ‹ › · View ▾ only.
- "+ Add a task" row at the top of the day list; Enter adds to today with the
  capture parser.
- Journal lines under a Notes heading; Coming up (next 7 days) folded.
- Band items stay until dealt with (P19). The band never repeats the sidebar
  badge as a second alarm; the badge links to the band.

## 3. Left-hand menu · V2 Balanced

- Sidebar label Journal → "Today" (day page keeps its date title); rename
  everywhere at once with help and LANG (P10). Reverses #140.
- Lists group: pinned projects and area lists as rows, "+ New list" last
  (`newProjectPrompt`). Focus target 3–5 pinned: pinning a sixth shows a quiet
  note ("6 pinned – 3–5 keeps your focus"); it never blocks or unpins.
  Every active project stays in Projects, one row each (part 2 spec).
- Every NAV_ITEMS entry gets `when:`: waiting (anything waiting), projects
  (2+ projects), people (any person page), pages (any own page), horizons (an
  area with a goal). Once shown, an item stays (P19). Anything with data
  already shows.
- First appearance: `.navsay` note with the reason, Got it / Hide.
- More fold: Organisations, Pages, Horizons, Routines, Trackers, Book, History.
- Counts: hot only; others on hover or focus.

## 4. Progressive disclosure mechanics · V3 Radical

- Ladder: Lists → Organise (GTD) → Outline → Present.
- "Your toolkit" card on Today and in Settings: four levels, Turn on and Tour.
- The level gates the sidebar, readings, line tools and Present.
- Tours reuse the tour project and What's new animations.
- Risk: levels are modes; mixed needs (Lists + Present, no GTD) don't fit a
  ladder.

## 5. Switching from Microsoft To Do · V2 Balanced

- "Coming from Microsoft To Do?" wizard: bring lists (paste or CSV), check
  what each becomes, land on Today. One main button, Back on every step (P17).
- Mapping: list → List / Project / Area (pick); steps → sub-tasks; due → Due;
  reminder → reminder; Important → ★ tag; notes → note line; completed → done
  (optional).
- Coach strip: Who and Where move after the first import or task. Where
  becomes a Needs you item if data is still browser-only after day one.
- Toast: "Brought in 46 tasks in 5 lists. Your To Do is unchanged."
- Check both formats (pasted list, Outlook Tasks CSV) before building.
