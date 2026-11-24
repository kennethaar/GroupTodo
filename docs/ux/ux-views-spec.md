# GroupToDo UX redesign, part 2: the other views

Decided 2026-11-24 in `docs/ux/ux-views-review.html` (findings and mockups
live there). Builds on `docs/ux/ux-redesign-spec.md` (part 1). Branch
`ux-redesign`.

Follow CLAUDE.md for every change: one issue each (show title and body first),
test first, help topic + LANG catalog, What's new animation for new GUI,
version bump + CHANGELOG. The review's mockups count as approved for the chosen
versions; wording not shown there still needs mockups. Add new rules to
`docs/ux/principles.md` (e.g. "teach once").

## Order

1. Patterns every view shares (V1)
2. Waiting for (V2)
3. Task details (V2)
4. Projects (V2)
5. Weekly review (V2)
6. People and Organisations (V2)
7. Report, Timeline and Hours (V2)
8. Routines, Chores and Trackers (V2)
9. Pages (V2)
10. Settings (V2)
11. Horizons (V1)

Still open: Next, Book.

## 1. Patterns every view shares · V1 Minimal

- Render `.tick` for task rows in every view; state words only for Doing,
  Waiting and On hold.
- Format every date with the app language (LANG), not `navigator.language`.
- Replace the bare ↓ with ⋯ › Export on every view head.
- Timer floats only while a timer runs (#399).
- Watch out: view heads still differ from view to view.

## 2. Waiting for · V2 Balanced

- Waiting view shows `state == waiting` only, grouped by person.
- To-dos tagged with a person and an ask/remind verb show in Next under
  `@agenda`; a one-time hint explains the move.
- Age chip from the asked-on or created date: quiet, amber after the
  follow-up days, red after twice that. Sort people by oldest item.
- Person head shows "Ask <name> for an update" only when an item is late.
- Filter: Late · All. Paste a reply and Export into ⋯.
- User note: keep V3's follow-up deck as a focus mode (doing) beside the
  list (reference, e.g. during a call). Asked: filter a list by who is
  calling you. See open questions.

## 3. Task details · V2 Balanced

- Rebuild `showTaskDetail` in this order: title with tick; rows Add to
  Today, Due, Remind me, Repeat, Context, Project (value or "Add"); Steps as
  a checklist with "+ Add step"; Notes; a More fold (Starts, Assign,
  Priority, Parent, Chat, Add to calendar); foot "Created … · Delete".
- Date rows use the same five setters (CLAUDE.md entry points).
- Repeat is one row opening the existing repeat picker.
- More fold state kept in PREF.
- User note: outlines must stay possible. See open questions.

## 4. Projects · V2 Balanced

- `projectRow()`: name, next action, exception chip ("1 late", "No next
  action", stale review), done/total.
- `wipLine()` above the list when too many are active, linking to Review ›
  Projects.
- Board: Active · Waiting · Someday; Completed and Cancelled under a
  "Done ▸" fold column.
- Readings: List · Board · ⋯ (Timeline, Reports). Weekly review leaves the
  readings. + New project is the add row; From a template in ⋯.
- User note: 3–5 is far too few for some; no extra clicks per project.
  See open questions.

## 5. Report, Timeline and Hours · V2 Balanced

- One Reports place (Projects ⋯ › Reports): tabs Done · Time · Plan, one
  period (This week ‹ ›).
- `reportSentence(period)` first: "This week: 12 done in 4 projects ·
  6 h 20 m clocked · 1 deadline next week." Then a small chart, then the list.
- `viewReports(tab, period)` joins the report, hours and timeline renderers;
  one ⋯ for Copy, Excel and Print. No walkthrough modal; a hint at first use.

## 6. Weekly review · V2 Balanced

- `reviewWizard(step)`: Get clear → Get current → Get creative, left rail of
  the routine's steps, progress "Step 6 of 14 · about 15 min left", Next step
  and Skip on every step, summary at the end.
- The card decks (the "solitaire" mode) stay as steps 6–9, reachable directly
  from the rail; answer boxes in a grid, never under the card.
- Time estimate per step from the routine page.
- Capture bar visible on every step.

## 7. People and Organisations · V2 Balanced

- `orgs` becomes a reading of People (one sidebar row).
- `personRow()`: avatar · name · organisation (quiet) · owes you n · oldest
  age chip · you owe n. Default sort: oldest owed first.
- Sharing status only on the person's page.

## 8. Pages · V2 Balanced

- `pages/8/` app pages leave Pages (they live under Settings).
- Sections Pinned (`navPins`) · Recent (7 days) · All A–Z; rows show the
  edited date, kind only when not a note.
- Chips Notes · Projects · People · More ▾. Readings List · Tree · ⋯ (Board,
  Mind map, Graph). The add row makes a note; Recipe and template in ⋯.

## 9. Horizons · V1 Minimal

- Bottom-up: Areas, Goals, Vision, Purpose; drop Horizon 1 (it is Projects).
- Plain names, altitude as a quiet subtitle ("Areas you keep · 20,000 ft").
- Empty horizons fold into one line: "Not written yet: Goals · Vision ·
  Purpose".

## 10. Routines, Chores and Trackers · V2 Balanced

- One Routines place, readings Checklists · Chores · Trackers, each only when
  it has data; chores and trackers stay sidebar rows only while pinned.
- `routineRow(name, rhythm, next, action)` with Run, Did it or Log.
- Hide `pages/8/` system lists. Update and inform notes and feelings words
  move to Settings › Writing.

## 11. Settings · V2 Balanced

- Storage warning on top while data is browser-only; then Your toolkit
  (part 1 §4) and `settingsSearch()`.
- Sections in order of use, collapsed with a one-line value; deep links still
  open the right one.
- Help and GroupToDo sections move to the Help button; theme text points at
  View ▾.

## Open questions

- Next: not decided (recommended V2).
- Book: user wants it out of core as a plugin. There is no plugin system yet.
- Waiting for: where the follow-up deck lives; "filter by who is calling".
- Projects: the WIP number, and what "no extra clicks" rules out.
- Task details: how outlines (steps with their own steps) show in the panel.
