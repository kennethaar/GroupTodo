# UX principles

Decisions about how GroupToDo should feel, written as rules so the next
change does not have to argue them again. Read this before any UX change or
audit. When a decision applies beyond one screen, add it here.

The **Product and design rules** in `CLAUDE.md` (execution views, cards,
technical constraints) are binding and are not repeated here. This file holds
the decisions made since, and the reasons.

Each principle: a rule, why, how to apply it, and where it came from. Keep
each one short. When two principles disagree, the newer decision wins; then
edit the older one so they no longer disagree.

## Words and labels

**P1. Say "area", never "space".** Internal names never reach the screen.
*Why:* `space` is a code word; users know areas. *Apply:* check new strings for
`space`. Fix the logic behind a complaint before touching labels.
*Source:* user decision, 2026-10-28.

**P2. Name a button by what it does, and say it once.** No body text that
repeats the title. *Why:* "Use server" confused; "One folder per area" under a
title saying the same was noise (#193). *Apply:* verb + object labels; cut
notes that restate the heading. *Source:* #193.

**P10. One place, one name.** A dialog or view is titled with the same words
that help, buttons and links use to reach it. *Why:* "Vault & sync" opened a
dialog titled "Settings", while a different "Settings" sat in the sidebar.
*Apply:* when naming or renaming a place, grep help and strings for the old
name. *Source:* UX-006.

**P11. A placeholder never looks like a value.** Use a word ("From", "Name")
or a clearly fake example, never a plausible setting. *Why:* "08:43 – 08:43"
read as hours already set, and wrong. *Apply:* check empty fields in pictures,
not only filled ones, and fix shared inputs (`clockInput`) at the source.
*Source:* UX-005, UX-017.

**P12. Name the place, never the file; show words, never storage.** Say
where something is in the words the app uses ("Journal · Sat 7 Nov", a
page's title), never as a path like `journals/…/2026-11-07.md`. The same for
what is stored inside a file: no `[[p/Name]]`, `c/`, `key::` or state codes
like `TODO` on screen; show the name, the `@context`, the plain word.
*Why:* a path or a code is storage, not something the user knows; the task
panel showed `[[p/Nora Vik]]` and `WAIT` where lists said "Nora Vik" and
"Waiting". *Apply:* search hits, links, backlinks, errors, edit boxes,
buttons that set a stored value. Show a path only where the user manages
files, such as Vault & sync. *Source:* UX-009, UX-012, UX-013.

**P27. Real names, never codes.** Whatever the screen lists is named by
what it is or makes: "Project, Active", "Person", "Day page", never its
file or folder code (`1`, `p`, `journals`). *Why:* Routines listed the page
templates as checklists called "-", "0", "1", "a", "journals", each with a
Run button. *Apply:* any list built from files or folders; map codes to
words where the list is drawn. *Source:* #494, user decision, 2026-12-16.

## Choosing and settings

**P3. Pick, don't type.** A setting with known values is a list with the
current one marked, then "Another value", then "Take it off" last. No
"Change it / Take it off" menu first, no typing `key:: value`.
*Why:* typing and two-step menus felt like extra work (#137). *Apply:* reuse
`timerSettingMenu` / `openContextChipMenu`. *Source:* #137.

**P4. Offer only what can work now.** Hide a choice until its precondition
holds. *Why:* a dead option makes people guess what it means. *Apply:* gate
buttons on the real condition, not on a setting. *Source:* #193.

**P5. Detect, then ask.** When reading someone's existing setup (symbols,
tags, folders), show what was found and let them say what it means. Never
preselect one person's conventions. *Why:* #288 baked in the user's own
mapping for everyone. *Source:* #288.

## Navigation

**P15. A switch holds readings; a way back sits above the title.** A
view's segmented switch lists only that view's own readings. A link back to
where you came from is a quiet `‹ Place` link above the title, never a
button in the switch. *Why:* the review switch read "‹ Projects · … ·
Projects", one word for two jobs side by side. *Apply:* Weekly review,
Contexts, and any view opened from another. *Source:* UX-015.

**P17. One main button per dialog, and every step has Back.** The footer
holds Cancel and the one thing the dialog is for. Options only some people
need fold under More. Receiving (Paste a reply) sits apart from sending. A
step that follows another has `◂ Back`, which returns with the choices kept.
*Why:* Ask for an update ended in five buttons, and its note step had no way
back to the lines. *Apply:* wizards, reviews and multi-step dialogs.
*Source:* #363.

**P19. What shows up for attention stays until it is dealt with.** An item
that appears because something needs you stays put until you have done that
thing, even if a count drops below its trigger on its own. When it goes, say
where it went, and let it leave visibly (slide out; fade with reduced
motion). *Why:* an item that vanishes while you use it, and moves the ones
below, makes the sidebar hard to predict. *Apply:* any sidebar item, badge or
banner shown on a condition. *Source:* #450 follow-up.

**P23. A routine walked through other views keeps its place in sight.**
A view opened from a step of the weekly review carries a strip on top: which
step it is, its other places to go, a way back, and one main button, Done,
next step. The strip stands in for the view's own `‹ Place` link. *Why:* a
step's button opened Contexts or Waiting for and the review was gone, with
no way back and nothing to tick. *Apply:* any routine or checklist whose
steps open other views. *Source:* #537.

**P24. Teach by doing, one voice at a time; never lock.** A page's guide
shows on its first visit and nowhere else, after nothing else is talking.
A getting-started step ticks itself when the thing is done, not when its
page is opened, so the app never asks "did you do it?". Every feature is
open from the start: no locks to earn, no "you unlocked" messages, no
celebrations. Feedback is the tick and the count; one short line when the
list is done. *Why:* the old onboarding had up to four guides on the first
Journal, a tour that counted visits and had to ask, and the idea of unlocks
fails Krug: a lock adds doubt per click and spends goodwill, a celebration
is happy talk. *Apply:* onboarding, first-use notes, any checklist the app
keeps for the user. Ticking your own to dos may throw confetti while
Celebrations is on (Kenneth's decision, v1.288.0). *Source:* #540.

**P25. Add where you are, on top.** Every screen that lists things starts
with one "+ Add …" row at the top of its list, the To Do way: "Add a task",
"Add a person", "Add a project", "Add a checklist". What you add lands in
the list you are looking at (a context gets that context, a project's page
that project, a person's page that person), and the row says where at its
right. Enter keeps you in the row for the next one. The same on a phone:
on top, not at the bottom. A screen with no list of its own adds to the
Journal. *Why:* the one capture bar said "Enter adds to today" on every
screen, so a task typed on @phone or a project landed somewhere else; and
the user wants the add on top everywhere. *Apply:* any list view or page
section that holds items; replace a "+ New …" heading button with the row.
*Source:* #494, user decision, 2026-12-16.

**P26. Lead with what you use; setup waits at the bottom.** A page opens
with the list you came for. What you change rarely (built-in texts,
templates, word lists) folds under More at the bottom, closed. Blurbs that
explain a section show only while it is empty. Row details that do not
change a decision (step counts, "as needed") go. *Why:* Routines opened with
three explained blocks before the checklists. *Apply:* every view that
mixes things you use with things you set up. *Source:* #494, 2026-12-16.

## Phone

**P16. On a phone the words get the width.** A row's title wraps over
the full width and is never cut to "…"; its chips go on a line under it.
Tools get a row of their own, and anything tapped is a full-width row or
at least 44px. Show a bar, not a bare number. *Why:* Chores on a phone
showed "Gi m…" beside a "1000%" chip that ran off the edge. *Apply:* any
list read on a phone. Check at 390px. *Source:* #343.

**P20. A tap that brings up the browser's own ask sits where that ask's
answer will be.** The browser centres its dialog with Allow on the right,
just below the middle, so our button goes there too. *Why:* reconnecting
two folders on a phone meant four taps in two places. *Apply:* any button
that opens a browser permission prompt on a phone. *Source:* #490.

## Keyboard

**P6. Letters search, arrows move.** Letters jump to the option whose name
starts with them; arrows and number keys move (numbers laid out like the
screen). Never bind W/A/S/D or any letter to movement. *Why:* letters must stay
free for names. *Source:* user decision, 2026-10-16.

## Data and trust

**P7. Never change the user's names or data on their behalf.** No automatic
renames, moves or merges; suggest and let them do it. *Why:* an onboarding fix
renamed an area after its folder and the user objected. *Source:* 2026-10-28.

**P13. Only symbols are commands; never cut words from a sentence.** A
plain word stays text. A context, person or project comes only from `@`, `#`
or a picker. Dates are the one exception, because their grammar is clear
("tomorrow", "in 3 days"), and they can be undone with Keep the words. The
sentence is always kept whole: an `@tag` stays where it was typed, as a
quiet inline link, and that is the one place a row says it. No chip
repeats it. One exception (#494): a tag at the very end of the line is not
shown on a row under that context's own heading or page, which already
says it; a tag inside the sentence always stays. A plain word that matches a context, person, organisation or
project is offered as a suggestion, and the pick makes it a link.
*Why:* "milk for the office" became "@office milk for the". Contexts are
ordinary nouns, so guessing them gives false positives and broken
English; a chip beside the link said everything twice. *Apply:* capture,
the outline and paste. Example text must show input people should really
type. *Source:* UX-007, revised by the user after v1.112.2.

**P18. What the machine needs stays out of what you edit.** Text you
write or reword shows only words meant for people. References, ids and
other text the app reads back are shown read-only next to it, said to be
added automatically, and put back when it goes. *Why:* the ask note mixed
`Reference (leave as is): Work-…` lines into the message, where one stray
edit would cut the reply off from its task. *Apply:* any message, export or
template that carries ids. *Source:* #372.

**P21. What an AI wrote says so, once, and you decide what it is.** Lines
from an AI go under one marked heading (`✦`, `by:: AI`), linked to where
they belong, and are asked about like any captured line: to do or note,
then what they still lack. The mark is on the heading, not on every line;
where one line is asked about alone, it says "Written by AI". *Why:* a
catch-up line set as a to-do could not become a note, and the AI's words
mixed with yours with no sign of who wrote them. *Apply:* any feature that
pastes or imports text an AI wrote. *Source:* #516 follow-up.

**P22. Show how, at the user's pace.** An animation waits for Play, so
its headline and intro are read first (#537). It plays once and stops
with Play again and Next; it never turns on by itself. A callout spotlights
one part at a time: the part first, to read it, then its words, with the
rest faded, and it moves straight on to the next part. The first time a new
thing is used, a note that can be passed by offers See how it works
(`newsFirstUse`). *Why:* the catch-up animation was too fast to read, and
lit everything up again between callouts. *Apply:* every What's new
animation and every new feature that has one. *Source:* #516 follow-up.

**P14. Capture views keep the order you wrote; doing views group.** The
Journal shows lines as written, in the order written, and never groups
by context, on any screen. Next is for doing, so it groups by context, one
header per context with its count, the group with the most urgent action
first; the header is a button that shows that context alone. *Why:* the
Journal is where things are got out of your head; sorting belongs where you
pick what to do. *Apply:* any list: decide first whether it is for
capture or for doing. *Source:* UX-007 follow-up, 2026-11-07.

## Building

**P8. Grow an existing feature before adding a new one.** New kinds of data
(hours, expenses, stock) extend trackers or properties with a small
definition, not a parallel system. *Why:* one mechanism to learn; reusable
logic (#12). *Source:* #12.

**P9. Judge layout in the real app.** Verify UI changes in `docs/demo.html`
(`node tests/ux-shot.mjs <topic>`), never in a mock page. *Why:* a mock missed
a global `.big` class and the same bug shipped twice. *Source:* 2026-10-29.
