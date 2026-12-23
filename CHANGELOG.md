# Changelog

The version is `APP_VERSION` near the top of `grouptodo.html`, and it is shown
beside the name, top left. Every change that is pushed raises it: the last
number for a fix, the middle one for a feature, the first one for a change
that breaks existing vaults. Newest first.

## 1.288.0 - 2026-12-23

- Next › List: a to do you tick by hand, on any list, fills its circle and draws
  the check.
  A little confetti flies off it. The last one on Today, or every tenth tick
  this week, is a big burst. Bulk ticks and un-ticks stay
  quiet. Settings › Preferences › Celebrations turns the confetti off, and the
  review's Starfield button is now called Celebrations too (#579).

## 1.287.0 - 2026-12-19

- Vault and sync: the command line can add nested lines. `outline` writes a whole
  plan or work log at once, with its headings, tasks and notes, on a page or under
  a line you already have. `add` can put one task or note under another line with
  `--in` (#571).

## 1.286.0 - 2026-12-19

- Vault and sync: the command line can count. `stats` gives tasks by state,
  projects by status, and how many areas, goals, people and contexts you have.
  `stats done` counts the tasks finished in a week, a month or any dates, by
  context, project, area or person. `stats mentions` counts the people and
  organisations your Journal links to. Tasks on private pages are not counted,
  and private names are not shown (#571).

## 1.285.0 - 2026-12-19

- Help: 12 topics have a See how it works button that plays a short animation,
  where words are not enough. Links, Dates, Hold, Repeat, Queries, Present,
  Slide layouts, People Board and Contexts Sort have a new one (#471).
- Help: the Dates topic said Tab takes a date. It is Enter, unless you chose Tab
  in Settings (#471).
- Help: a topic with no picture no longer shows the word null (#471).
- Plan it with an AI: hiding names no longer changes the app's own sentences. A
  person called "The Shop" turned "The text belongs to" into "#person3b text
  belongs to" (#345).
- Plan it with an AI: a next action the project already has is not added again,
  and the AI is asked to keep its words (#345).

## 1.284.0 - 2026-12-19

- Settings: What's new plays the newest animations, up to 30, with their names in
  a list to pick from. Before, it showed this version only, and most animations
  had been deleted too early (#471).

## 1.283.1 - 2026-12-19

- Waiting for: the animation about hidden names now says why they are hidden and
  shows where the real ones are kept (#345).

## 1.283.0 - 2026-12-19

- Waiting for: Copy for AI (Plan and Slides) and the AI buttons in project
  planning now hide names in the prompt, as Let AI write it already did. A
  person goes as #person1 and an organisation as #org1, and the names come back
  when you paste the answer. Web links and street addresses are now hidden too,
  like email addresses and phone numbers (#345).
- Waiting for: a name with no page can be missed. The dialogs for Let AI write
  it, Plan and Slides offer words that look like names, and you can read the
  prompt there before you copy it. The buttons in project planning copy it at
  once (#345).
- Waiting for: folded notes, and text you pasted under a line, are left out of
  these prompts. An email page that a line links to still goes along in Plan and
  Slides, with the names hidden (#345).
- Waiting for: the Hide names tick box in Let AI write it is gone. To send the
  real names, click the count of hidden names and choose Send the real names
  this time. It counts for that prompt only (#345).
- Waiting for: in these dialogs Copy is now the main button until you have
  pasted an answer, and the prompt is folded (#345).

## 1.282.1 - 2026-12-18

- Links and aliases: a link to a project still opens it after you complete the
  project or change its status. Before, GroupToDo said the vault did not have
  the page. A link to a project you have renamed is still not found (#474).

## 1.282.0 - 2026-12-18

- Vault and sync: if you use GroupToDo through its optional server
  (`serve.py`), changes made on another device or by an AI assistant now show in
  an open window within a few seconds. Before, you had to leave the window and
  come back. A page you are typing in updates after you finish (#406).

## 1.281.0 - 2026-12-18

- Vault and sync: the command line, which AI assistants can use, no longer shows
  or searches text you pasted under a line or your folded notes. Programs that
  open your files directly can still read them. If your AI runs on your own
  computer, you can turn this off with `"showPasted": true` in the command's
  settings file (#571).

## 1.280.0 - 2026-12-18

- Vault and sync: from the command line you can now give a task a context
  (`context`) and keep an email under it (`under`, or `add --under`). The email
  is saved word for word in a folded note (#571).
- Vault and sync: Ask for an update and Send an update now leave out folded
  notes, as Copy text does (#571).

## 1.279.4 - 2026-12-18

- Getting started: the Microsoft To Do import now lists only the tags of the
  tasks you bring in. Tags used only by done tasks appear once you tick the box
  to import those too (#576).

## 1.279.3 - 2026-12-18

- Getting started: Report a problem now adds more of what we need to see the
  same problem: which windows opened and closed, the screen you were on, your
  display size, your theme and any errors in the app. Window titles and error
  messages are left out, because they can contain your words. If a report is
  too long for an email link, it is copied so you can paste it (#576).

## 1.279.2 - 2026-12-18

- Getting started: the ladybug button for reporting a problem is now in the
  bottom right corner, below the Help button and the timer (#576).
- Getting started: Report a problem now shows the exact text it adds to your
  message: where you clicked in the last 30 seconds, which part of the app's
  code ran, the version, your window size and your browser. Your tasks and
  notes are not in it (#576).
- Getting started: in the Microsoft To Do import, the "Also bring the N done
  tasks" tick box and the summary of where your lists go (for example
  "4 projects to Active") now sit next to the Add button instead of at the
  bottom of a long list. Ticking a tag no longer scrolls the window back to
  the top (#576).

## 1.279.1 - 2026-12-18

- Getting started: the Microsoft To Do import now also accepts a list email
  in plain text, where tasks are marked ❏ and ✔. This works in the import box
  and when you paste the email into a page. Before, GroupToDo said the email
  was not from To Do. Steps, stars and due dates come along (#576).
- Getting started: the button for reporting a problem is now a white ladybug
  instead of a black dot, and it no longer covers the timer (#576).

## 1.279.0 - 2026-12-18

- Vault and sync: you can now change your checklists from the command line.
  `check-add` and `check-remove` work on your own checklists and on the items
  under a step of the Weekly review, such as Wallet and pockets. In the
  review, the step Run your checklists now lists the checklists that repeat
  (#571).

## 1.278.0 - 2026-12-18

- Vault and sync: `review-restart` starts the Weekly review over from the
  command line, with no step ticked. `review` now also shows when the
  review was begun, so you can tell whether the ticks are from this week (#571).
- Waiting for: Ask for an update works from the command line. `ask` drafts the
  same email the app writes, with a link on each line for the answer. You send
  the email yourself, then run `asked` to mark the lines as asked (#571).

## 1.277.0 - 2026-12-18

- Vault and sync: you can now do the Weekly review from the command line.
  `review` shows the step you are on and what it asks about, and there is a
  command for each answer. Steps you tick off show up in the app too, so you
  can start the review in one and finish it in the other. An AI assistant can
  use it to take you through the review by chat or voice. `about` answers how
  GroupToDo works, from the app's own help (#571).

## 1.276.0 - 2026-12-18

- Getting started (#576): imports are now marked as beta. A small bug button
  in the bottom-right corner opens Report a problem, where you can say what
  went wrong and send it by email (no account needed) or on GitHub. The
  report lists which kinds of buttons you pressed in the last 30 seconds,
  but never anything you typed, and you see the list before sending. A
  one-time tip points out the bug button when you first open the app or
  finish an import.
- Settings (#576): Settings has a new Import part. Use it any time after
  setup to bring in lists from Microsoft To Do, or notes from Obsidian,
  Logseq, WorkFlowy, Dynalist or Markdown files. Import files has moved
  there too.

## 1.275.1 - 2026-12-18

- Getting started (#576): a To Do task that becomes a project keeps its due
  date as the project's deadline, and Undo after an import also removes a
  context that only the imported tasks used.

## 1.275.0 - 2026-12-18

- Getting started (#576): bring your lists from Microsoft To Do. In To Do,
  email a list to yourself and paste the email into GroupToDo, or pick
  Microsoft To Do in Bring your notes in. Each list gets a card where you
  pick what it becomes: each task a project, one project, tasks to do or
  Someday/Maybe. Steps, notes, due dates and ★ come along, and #tags can
  become contexts. Done tasks stay out unless you ask for them. Projects land
  in Active, and Undo takes everything out again.

## 1.274.2 - 2026-12-18

- What's new (#578): it names where each new thing is, such as
  "Weekly review", above what it is. The first sentence alone often did not
  say which page it meant. This holds in the welcome message, the update
  message and the What's new list.

## 1.274.1 - 2026-12-18

- States and Waiting for (#577): the tick's hover text now says what a click does.
  On a done to do it reads "Done. Click to undo"; it used to say "Not done
  after all", which looked as if the to do was not done. An open one says
  "Mark done". Both add "or press and hold for more" where holding offers
  the other states.

## 1.274.0 - 2026-12-17

- Horizons (#507): the page now starts with the areas you keep, then goals,
  vision and purpose. Each horizon shows its plain name, with its height in
  small grey type, where it used to say "Horizon 3". Projects and next
  actions are gone from this page; they have views of their own. Horizons
  you have not written yet share one line at the bottom, "Not written yet:
  Purpose & principles". Click one to write it without leaving the page. Add
  a responsibility is now a row on top of the list, vision and purpose each
  have one Edit button, and a responsibility shows how many projects it has
  only when it has any.

## 1.273.0 - 2026-12-17

- Weekly review › Finish: the starfield after Mark the review done is now a
  short, quiet look up at your higher horizons. The cards are your areas of
  focus, goals, vision and purpose, with a question where nothing is written
  yet. Every second star asks a question, twelve stars end it, cards are
  easier to hit, and the arrow keys steer. It ends with: there is always more
  to do than there is time, so the question is whether you are doing the
  right things.

## 1.272.2 - 2026-12-17

- Settings: picking a part in the index stops with that part at the top, lit
  up, also the last part and also when the page is drawn again on the way.
  Before, the page could run on to the bottom and leave the part out of sight.
  Help and About GroupToDo now come last, after Integrations and Advanced:
  they are not settings.

## 1.272.1 - 2026-12-16

- Projects: when a project's last action is ticked off, the question that
  follows says "‹Project›: no next action" and offers four plain buttons: Add a
  next action, Done, Not now (Someday/Maybe) and Let it go (Cancelled), with
  Open the project under them. It stays until answered or closed, shows no
  shelf numbers or key letters, and a move to Someday/Maybe or Cancelled can be
  undone. A folder's guide file, or a sync app's conflict copy of it, no longer
  shows up as an empty project. (#574)

## 1.272.0 - 2026-12-16

- People › List: puts who owes you first (oldest first, with aging pills: amber
  after a week, red after two, and Ask for update only when someone outside the
  area is late), followed by In open work (non-overlapping counts of items to
  raise and open tasks) and Everyone else folded into one clickable line at the
  bottom. Sharing status stays on the person's page (Not in this area) instead
  of repeating on every list row. Board, Cards, Import contacts, Export
  contacts (.vcf), Paste a reply and Import a reply wait under ⋯. Organisations
  stays its own view with the same three zones and Other organisations folded
  below. Each person's page now also has Export vCard (.vcf) under its ⋯ menu.
  (#509)

## 1.271.0 - 2026-12-16

- Journal: opens with Needs you, and only when something does. Calendar sync
  problems, late tasks (expandable inline with Move to today, capped at 5
  with See all in Next) and overdue waiting-fors come first; projects to
  check, a due weekly review and unread replies fold into one Also row while
  anything urgent is up, and show straight away when only soft nudges remain.
  Gone on a calm day. Below sit one quiet line for what is up next, your
  Tasks card (+ Add a task, today's tasks, Started earlier and done today),
  Notes for your day's lines, and Coming up folded to one line. View holds
  Hide done, Track this day, Calendar settings, Open week view and Present.
  The sidebar shows a quiet dot on Today that scrolls to Needs you instead
  of a second alarm. (#495)

## 1.270.0 - 2026-12-16

- Waiting for › List: shows only what others owe you, grouped by person with
  who owes you longest first. Your own to-dos to ask or remind someone move
  to Next under @agenda (with a one-time hint). Each row shows how long it
  has waited — amber after a week, red after two — and Ask for an update
  appears on a person's header only when something of theirs is late. Filter
  is Late · All, and Paste a reply, Import a reply and Export wait under ⋯.
  Follow up steps through late items one at a time (Nudge, Got it, Still
  fine · a week) from the head while any is late and from the weekly review.
  Talking to narrows the screen to one person with both what they owe you
  and what you meant to raise with them. (#501)

## 1.269.0 - 2026-12-16

- Next › List: a row of context pills (All + each active context, with a red
  dot when anything in that context is late) sits above + Add, remembered on
  this device. Next › Board now groups by state (To do, Doing with "3 is the
  aim", Waiting) by default, with drag-to-change-state and clickable @context
  chips; By context and By tag stay in the switcher. Next › Agenda replaces
  the month grid with Late, Today, Tomorrow, This week and Later; Month waits
  under ⋯ alongside Contexts, Sort contexts and Export. (#500)

## 1.268.2 - 2026-12-16

- Timer: always stays floating in the bottom right corner on a computer
  instead of moving out of the sidebar when started. (#499)

## 1.268.1 - 2026-12-16

- Timer: slides smoothly between the sidebar and the bottom right corner when
  started, stopped or dismissed, so you see where it goes (skipped when
  reduced motion is on). (#499)

## 1.268.0 - 2026-12-16

- States and Waiting for: one look in every view. Every screen now uses the
  same round tick for a task — Journal, pages, boards, chores, search, week
  view and backlinks — with a quiet word beside the circle only for Doing,
  Waiting, On hold or a custom stage. Export moves off the heading into ⋯ on
  Next, Waiting for and Book (matching Projects and Pages). The Timer waits
  quietly in the sidebar when idle and floats bottom right only while it runs
  or rings. (#499)

## 1.267.0 - 2026-12-16

- Waiting for › List: reads like Next. Each row has Next's round tick: a
  dashed amber ring for what someone owes you, a full ring for what is yours
  to do. Under the title a quiet line says the project, a due date, how long
  it has waited, "to ask Sam", or whose to do it is. The people stand in
  one card, each a header with a count; click a name to see only them. What
  you are to ask someone comes after what they owe you. + Add says Journal,
  where the line lands. Search and sort wait behind Filter; All, Overdue and
  Not asked yet stay in sight. Export is the ⤓ beside Paste a reply. (#499)

## 1.266.0 - 2026-12-16

- The top bar: add where you are. Every list starts with a + Add row on top.
  A task typed on Next, a context, a project or a person's page lands in
  that list, and the row says where. People, Organisations, Projects, Pages
  and Routines add a person, an organisation, a project, a note or a
  checklist the same way. On a person's page the row ends with who does it:
  their name gives it to them, I do makes it your task with their name on
  it. N goes to the row. The top bar is Back, Forward, Search or go to… and
  Help; light or dark is on the Journal and in Settings. A task shows its
  project and only what needs you; the rest shows when you point at it.
  Next's readings are List, Board and Calendar; List contexts and Sort
  contexts are under ⋯. Routines starts with your checklists, and keeps task
  types, word lists, update notes and page templates, by name, under More.
  The sidebar puts what you do first and what you look up below the line,
  without counts. (#494)

## 1.265.0 - 2026-12-15

- Pages › List: your own pages, the way a notes app lists them. The pages
  you pinned to the sidebar come first, then the 8 you edited last, then
  every page A to Z, open. The app's own lists stay in Routines. Notes,
  Projects and People are chips, and the other kinds wait under More. List
  and Tree are the readings; Board, Mind map, Graph, New recipe and New from
  a template are under ⋯. A row says its kind only when it is not a note,
  and the day it was edited. (#505)

## 1.264.1 - 2026-12-15

- Present a page: Save as Impress file and Save as PowerPoint file work again
  on the web. The Exporter tab no longer waits forever. Read them (searching
  PDFs) and Annotate had the same fault and work again too. Saving the
  Exporter page from the browser now keeps its name, GroupToDo-Exporter.html,
  so the saved copy works beside a downloaded GroupToDo. (#573)

## 1.264.0 - 2026-12-15

- Projects › List: one line per project, its next action beside its name,
  then only what is wrong (late, no next action, not reviewed for 3 weeks
  or more) and done of all. Every project is in sight, with no paging, and
  the heading says how many. The statuses are Active, Waiting for, Someday
  and Done; Needs you shows only the late ones and those with nothing to do
  next, and they come first. Area, organisation, person and sort wait
  behind Filter, and what you picked is kept for next time. The board says
  its columns in words, folds Completed and Cancelled into Done, and puts
  held projects at the foot of Active. Timeline, report, hours, templates
  and export are under ⋯, and Weekly review is always in the sidebar. (#503)

## 1.263.1 - 2026-12-15

- Urgency: a project's deadline counts for its todos. A todo with no sooner
  date of its own takes it, so a project past its deadline moves up in Next
  and in the project list, and its card says late. A deadline never closes a
  project.

## 1.263.0 - 2026-12-15

- A task's panel: laid out the way Microsoft To Do lays it out. One row each
  for Add to Today, Remind me, Add due date and Repeat; Steps, Notes and Add
  file follow. Remind me picks a day, a time
  and a reminder in one place. Repeat is always there, in To Do's words. On a
  task on hold, the Today row takes it off hold and onto today, and puts it
  back when pressed again. State, who does it, priority and chat wait under
  More, and what is set there shows as one line under the title. Delete is
  at the foot. (#502)

## 1.262.0 - 2026-12-15

- Weekly review: Catch up with an AI is the first item of Empty your
  inboxes, and now settles what you wait for. The prompt asks about every
  waiting-for, also one on a day page, from the day it began. Answers come
  first, on Still waiting: Got it settles it on the day the answer came, and
  Wrong message tells the next prompt to skip it. Work you did is
  marked done on the day you did it, with or without a task. Nothing saved is
  offered again, the answer still reads after a reload, and an answer with no
  code says the AI did not get the whole prompt. Apply ticks the item; the
  short review of the new lines goes back to the step. (#516)

## 1.261.0 - 2026-12-15

- Vault and sync: a command line, `grouptodo-cli.mjs`, reads and changes a
  folder with no browser or server running, for scripts and AI assistants. It
  runs the app's own code, so a rename takes its links with it. Every change
  can be undone, and pages and lines you name as private are never shown (#571).

## 1.260.1 - 2026-12-14

- Vault and sync: pages kept in the browser could trade texts, so one page
  showed another's lines, when a save ended while they were being read. They
  are now read in one go (#570).
- Vault and sync: an old file or a conflict copy is deleted only once the page
  its lines went into is saved. A page that could not be saved stays in the
  browser until it can (#570).
- Vault and sync: a line or page is no longer moved onto a page that is still
  loading, where it was lost. The app says so, and nothing moves (#570).
- Vault and sync: a page named with a dot first, such as .NET, is saved as
  -NET. Its file was hidden and the page gone at the next start (#570).

## 1.260.0 - 2026-12-14

- Dates and reminders: only a missed Due date is late, or the day of a
  Waiting task or a repeat. A task past its start day is no longer red or
  counted as late. In the Journal it stands under Started earlier and says
  since Mon. With a start and a Due, it is late only after the Due (#569).
- Journal: the list Due Today & Late is now called Today & Late (#569).
- Dates and reminders: a new day picked on a task with both a start and a Due
  moves the one you clicked and keeps the other (#569).

## 1.259.3 - 2026-12-14

- Vault and sync: on a phone, the app's language file, 8/Languages/English.md,
  is no longer turned into bullets and doubled when you allow the folder. A
  file that was is put right the next time the area opens (#232).
- Contexts: a context your lines spell two ways, @Computer and @computer, has
  one widget file. The empty copies a phone made of it, "@computer (1).md" and
  up, are taken away (#474).

## 1.259.2 - 2026-12-14

- Getting started: help and What's new send you to Settings to open the
  installed app. Once installed, Use as an app is ticked in the list and has
  no button there (#568).

## 1.259.1 - 2026-12-13

- Getting started: What's new shows Use as an app as a short animation (#568).

## 1.259.0 - 2026-12-13

- Getting started: Use as an app gives GroupToDo its own window and icon.
  Press Install or open in the Getting started list, or in Settings ›
  GroupToDo. If it is already installed, the browser offers to open it. It
  shows in Edge and Chrome 158 or later on a computer, when GroupToDo was
  opened from a web address (#568).
- Getting started: the list is no longer cut off by the sidebar, so Go, Show
  and Open are in sight (#540).

## 1.258.1 - 2026-12-11

- A page: a recording in assets/ plays where you click it, as a time in a
  video's description does (#567). A line with [▶ 0:06](assets/x.ogg#t=6)
  shows ▶ 0:06; click it and the recording plays from 0:06 in a player at
  the bottom of the screen. Another time in the same recording jumps there;
  the time playing is marked, and ✕ closes the player. A recording dropped on
  a line plays from the start instead of downloading.
- Pages: fixed `⋯` menu (including Turn into → Note), Share menu, and
  page header actions silently doing nothing when clicked on a page open
  in the right side pane from another area (#566).

## 1.258.0 - 2026-12-11

- Pages: redesigned the page header and ⋯ menu — Pin to sidebar, Pin to
  right pane, Share (Copy link, file path, Copy for AI, Export), Plan, and
  Focus sit calmly on the page; the raw file path moves to a hover tooltip
  on the title; the ⋯ menu is now a clean two-column grouped sheet with
  live filter and "Turn into" tiles (including turning a project into a
  note); "Copy into page" moves to the Linked References header (#566).

## 1.257.10 - 2026-12-11

- Weekly review: in Simple Review projects, an empty "What does done look
  like?" box shows a clickable "Use project name" chip (or press Tab) that
  fills in the project's title ready to edit or accept (#565).

## 1.257.9 - 2026-12-11

- Pages: text in Linked References (headings and lines) can be dragged to
  select and copy without opening the source page, while a plain click
  still opens it (#564).

## 1.257.8 - 2026-12-11

- Projects: Linked References shows project headings in their normal
  casing with the project flag and status pill instead of uppercase
  eyebrows (#563).

## 1.257.7 - 2026-12-11

- Projects: every project now shows a terracotta flag at the start and a
  status glyph and colour at the end (▶ Active, ◷ Waiting, ⏸ On hold,
  ◌ Someday with dashed border, ✓ Done, ✕ Cancelled with strikethrough)
  across inline links, project cards, and page status pills (#563).

## 1.257.6 - 2026-12-11

- The line menu and toolbar: Plan it with an AI shows how many projects
  and next actions were detected under the answer box with a short Create
  button, and offers an optional Match names toast when newly created
  first-name people or lookalike organisations might match existing pages
  (#562).

## 1.257.5 - 2026-12-11

- The line menu and toolbar: Plan it with an AI starts every line with
  `- ` (two spaces per indentation level) and wraps each project name as
  `- [[1/<Project name>]]` (#561).

## 1.257.4 - 2026-12-11

- The line menu and toolbar: Plan it with an AI supports multiple
  projects in one prompt and answer, creating or updating each project
  and linking all of them from the source line with a single Undo (#561).

## 1.257.3 - 2026-12-11

- The line menu and toolbar: Plan it with an AI allows keeping next
  actions that are already in the notes or explicitly stated (#560).

## 1.257.2 - 2026-12-11

- Contexts: numbered duplicate contexts (such as `home (1)`) are hidden
  from `contextList()` right away when their base context or folder
  exists, and folded back into it on vault migration as well as full
  folder reads (#559).

## 1.257.1 - 2026-12-11

- Contexts: context names are matched without regard to case, preferring
  the existing context page over a task link in another case, so sensing
  and links do not create duplicate files. Numbered copies left beside a
  context page are folded back into it and removed (#559).
- The line menu and toolbar: Plan it with an AI uses hyphen bullets with
  two-space indentation inside a fenced code block, fixes stray asterisks
  in its headings, and reads answers wrapped in prose around a fenced
  code block (#560).

## 1.257.0 - 2026-12-11

- Weekly review › Clarify: in Simple, a line with lines under it has a
  third answer, Notes, with the 3 under it (0). It leaves the line and
  every line under it as notes in one go, as in All answers, and one
  Undo takes them all back. On a phone it sits under the other two (#523).

## 1.256.1 - 2026-12-11

- Weekly review › Clarify: a line you answered is never asked again. A
  note stays a plain line, and its answer was kept on the device for
  that week only, so on Monday, or in a new copy of the app, every note
  of the last two weeks came back. The answer is now kept on the day
  page itself, out of sight, and goes with the folder. At the first
  start after the update, what this device kept is written there too (#95).

## 1.256.0 - 2026-12-11

- Weekly review › Actions: in Simple, each to do in the page around the
  action has its TODO pill, as on the page. Seen one that is done
  already? Click its pill: it is done and leaves the questions. Undo
  puts it back (#532).

## 1.255.1 - 2026-12-11

- Weekly review › Steps: the steps you ticked come back after an update,
  in a new copy of the app or on another device. They are read from the
  Weekly review lines in your Journal when this device has none, so the
  review goes on where you were instead of at step 1.

## 1.255.0 - 2026-12-11

- Weekly review › Steps: a project card in Review projects has Not a
  project? (N) beside Skip this one. It turns the project into what it
  really is: just a note, one todo, or part of a responsibility. The
  review stays on the next card, and Undo puts a note back.

## 1.254.3 - 2026-12-11

- Weekly review › Clarify: editing a line on a Simple card offers
  people, projects, organisations, @ contexts and dates as you type, as
  on the line itself, and links a known name when you keep it. The same
  in Review actions and Review projects.

## 1.254.2 - 2026-12-11

- Weekly review › Clarify: the weekly review list its routine puts on a
  day page, CLEAR, CURRENT and CREATIVE with their steps and no line
  naming the list, is not asked about either, nor the Weekly review line
  the review keeps its ticks under.

## 1.254.1 - 2026-12-11

- Weekly review › Clarify: a checklist the app put on a day page, such
  as the weekly review routine, is not asked about line by line, nor are
  its steps. Tick them where they are.

## 1.254.0 - 2026-12-10

- Waiting for › List: a to do that starts with a person you know, such
  as "Sam send the budget", is a waiting for on them as soon as you
  leave the line, with Undo in the message. Review actions does the
  same with the ones already written, and reads the verb after the name.

## 1.253.2 - 2026-12-10

- Weekly review › Actions: a line that starts with a verb of two
  letters, such as Norwegian "be" (ask) or "se", is asked about that
  word and can teach it as a verb, in Simple and All answers. Short
  words that are never verbs, such as "on" or "om", are not asked about.

## 1.253.1 - 2026-12-10

- Weekly review › Steps: the start page no longer repeats the action
  lists. Actions with no verb, no context or no home are what the cards
  of Review next actions ask, and its row counts them. The birthdays of
  the next four weeks are on Look ahead, on Quick each on its own week.
  The nudges for loose, verb-less and stuck lead to their step.

## 1.253.0 - 2026-12-10

- Weekly review › Steps: a substep can have lines of its own, such as
  one per chat app under Texts and chat apps. The + on its row adds one;
  they are ticked under it, the substep says how many are done and ticks
  itself when all are (#539).

## 1.252.1 - 2026-12-10

- Weekly review › Clarify: the help for the All answers | Simple switch
  speaks only of the mode you are in, in plain words: Simple asks one
  question at a time, shows where the line comes from, and E edits it
  (#508).

## 1.252.0 - 2026-12-10

- Weekly review › Steps: Empty your head is a write box on the step itself,
  with a plain instruction: one thing per line, don't sort yet. Each line
  goes under a Mind dump bullet in today's Journal, and Clarify to zero asks
  about it in the same review. Stuck? Think of… holds a few prompts (#508).

## 1.251.0 - 2026-12-10

- Weekly review › Steps: Someday/Maybe and on hold shows one project at a
  time on the step itself and asks one question: is it time to start it?
  Start it now, Not yet or Let it go (A, Enter, X); on hold also Hold
  until. Two at a time is a link away. The start page no longer lists
  someday/maybe a second time (#508).

## 1.250.0 - 2026-12-10

- Weekly review › Steps: Review projects shows one active project at a time
  on the step itself: its outcome, next action and progress, with Keep
  going, On hold, Someday and Done (Enter, H, S, D). Each answer marks it
  reviewed. The start page's lists of stuck projects, projects without an
  outcome and projects not reviewed lately are gone: the card asks all
  three (#508).

## 1.249.0 - 2026-12-10

- Weekly review › Steps: Chase waiting for shows what you are owed on the
  step itself, never asked and oldest first, with Ask now and Got it. The
  start page no longer lists waiting for a second time (#508).

## 1.248.0 - 2026-12-10

- Weekly review › Steps: the review is one path, one step at a time, in
  David Allen's order: collect papers, empty your inboxes, empty your head,
  clarify; next actions, look back, look ahead, waiting for, projects,
  checklists; someday/maybe and on hold, new ideas. A rail on every screen
  shows where you are and goes to any step. Done · next names the next step.
  No tabs. A step done away from the app has its own screen; Finish shows
  what got done and the steps you skipped (#508).

## 1.247.2 - 2026-12-10

- Weekly review › Actions: a line that starts with a word the app does not
  know as a verb asks "Is it what you do?". Enter learns the word; it no
  longer puts a second verb in front. The Someday and On hold steps open
  their own pass again, also in Simple (#556).

## 1.247.1 - 2026-12-09

- Projects › Report: What's new shows the Report opening on projects as a
  short animation (#555).

## 1.247.0 - 2026-12-09

- Projects › Report: opens on the projects worked on in the period (#555).
  Finished ones say the day; those still going show what was done and what
  is left, on a line under the name. Tasks, beside Projects, shows each task
  as before; the first time, a note points there. Copy as text and Export
  to Excel give the list shown.

## 1.246.1 - 2026-12-09

- Settings: a calendar always comes into the private area you chose (#218).
  Before, when that area was not on screen, its meetings could land in the
  area that was, so they showed in both.

## 1.246.0 - 2026-12-08

- Keys on a line: your browser now checks spelling in lines, page titles,
  notes and the capture box (#553). Misspelled words get a red line, with
  suggestions on right-click. Links, tags, code and addresses are not checked.

## 1.245.1 - 2026-12-08

- Keys on a line: a drag that starts on a line's words now selects words,
  even when it leaves the line (#272). To pick whole lines, start the drag
  beside the words or on an empty line.

## 1.245.0 - 2026-12-06

- A page: Annotate, beside Full size on a PDF, opens it in a tab of its own
  where you can mark its text (#547). Select some words, add your own if you
  like, then Note or To do: the quote goes under the PDF's line, with your
  words under it. In the PDF a note is yellow, a to do orange and a done one
  green. The page chip on the line, such as p. 4, opens the PDF at the
  quote; a quote no longer in the PDF says not found. The PDF itself is
  never changed. It needs GroupToDo-PdfRead.html next to the app, as the
  Exporter is.

## 1.244.0 - 2026-12-04

- Search: words inside attached files are found too (#546). A line is a
  hit when its files have the words, and under it you see which file and
  the words around the find, marked. Text, Word, LibreOffice, PowerPoint,
  Excel and PDF files are read once, when attached; files attached before
  are read the first time you search. The words are kept beside each file,
  in assets/.text, so they sync with the vault. A PDF is read in a tab of
  its own, GroupToDo-PdfText.html next to the app, as the Exporter is: while
  PDFs wait, a quiet line under the search box says how many, and Read them
  reads them all and closes the tab.

## 1.243.0 - 2026-12-03

- Search: a line with most of the words you typed, but not all, is no
  longer left out (#545). It shows under Close matches, below the results,
  with the words it has marked. When no line has every word, the results
  say so and the close matches are right below. A one-word search is as
  before.

## 1.242.0 - 2026-12-03

- Present a page: ▾ › Save as PowerPoint file (.pptx) saves the whole talk
  as a file for PowerPoint, as Save as Impress file does for Impress (#543).
  Words stay words you can edit, each click lights and dims what it does in
  the talk, slides come in by PowerPoint's nearest transition, hidden slides
  stay hidden and your notes are the speaker notes. The file carries Noto
  Sans.

## 1.241.1 - 2026-12-03

- Slide layouts and charts: the cards on a versus, 2×2, scorecard or grid
  slide are a faint tint of the slide's own colours (#544). In the Paper and
  Linen themes they were white boxes under white words, in the talk and in
  Save as Impress file.

## 1.241.0 - 2026-12-03

- Present a page: ▾ › Save as Impress file (.odp) saves the whole talk as a
  file for LibreOffice Impress (#543). Titles, bullets and tables stay words
  you can edit; boxes stay boxes; charts and drawings come as pictures. Each
  click lights and dims what it does in the talk, and slides come in as they
  do here, by Impress's nearest transition. A hidden line with lines of its
  own is a hidden slide; your notes are the speaker notes. The file carries
  Noto Sans. GroupToDo-Exporter.html, next to the app, writes it.

## 1.240.2 - 2026-11-30

- Settings: dates are in the app's language, not the browser's. English on a
  Norwegian, Danish or German computer says Monday, 30 November, not mandag or
  Montag; the order and the clock still follow the computer's region. A
  language with no code keeps the browser's. (#499)

## 1.240.1 - 2026-11-30

- What's new: Copy with lines below gets an animation. (#274)

## 1.240.0 - 2026-11-30

- The line menu and toolbar: Copy with lines below, under Copy text, copies
  a line and every line under it as nested bullets, without #tags or
  properties. It shows on a line that has lines below. (#274)

## 1.239.0 - 2026-11-30

- Chores: a chore ticked on any page puts its next round in at once,
  for whose turn it is; the done toast says when and for whom, and Undo
  takes both back. Ask each time in a chore's Repeats
  keeps the question for that one. Again? now stays until it is
  answered. (#536)

## 1.238.2 - 2026-11-30

- Weekly review › Clarify: in Simple, Review actions takes the suggestion
  with Enter and asks for another with A; Review projects is A Active,
  S Someday. T and N stay to do and note, so they do nothing here. (#541)

## 1.238.1 - 2026-11-29

- What's new: Simple as the start of the review steps gets its
  animation. (#471)

## 1.238.0 - 2026-11-29

- Weekly review › Clarify: Clarify, Review actions, Review projects and
  the calendar start in Simple, one question at a time. All answers is one
  press away and is remembered. If you were on All answers without ever
  choosing it, each step says so once, beside the switch. (#523)

## 1.237.3 - 2026-11-29

- Weekly review › Clarify: Quick is called Simple now, in Clarify, Review
  actions, Review projects and the calendar: All answers | Simple. It asks
  one question at a time; it does not promise to be fast. (#523)

## 1.237.2 - 2026-11-29

- What's new: the Quick ways of Review actions, Review projects and the
  calendar each get an animation. The Getting started help picture is
  taken again. (#471)

## 1.237.1 - 2026-11-29

- What's new: Getting started gets its own animation: the list at the foot
  of the sidebar, Go, the page's round, a job ticking itself and Lines
  inside lines. The Clarify Quick and substeps animations point at each
  button before it is pressed, and Clarify Quick now shows Just a note
  too. (#471)

## 1.237.0 - 2026-11-29

- Weekly review › Steps: the calendar has All answers | Quick. Quick shows
  six weeks in a strip, two back and four ahead. Back: each meeting of the
  last two weeks asks if anything is left to do. Ahead: each week asks if
  anything needs preparing. N Nothing, or T A to do, typed in. A to do
  goes under the meeting, or on the week's page. Last: and Undo as in
  Clarify. (#534)

## 1.236.0 - 2026-11-29

- Weekly review › Projects: All answers | Quick, as in Clarify. Quick shows
  one project at a time with its page, which scrolls for the context. Type
  what done looks like and press Enter, then N Someday or T Active. New
  projects from Clarify come first. Last: and Undo as in Clarify. (#533)

## 1.235.0 - 2026-11-29

- Weekly review › Actions: All answers | Quick at the top, as in Clarify,
  remembered. Quick shows one action at a time in its page and asks only
  what is missing: the verb, then the context. T takes the likeliest, shown
  as the line it makes; N picks another from a short list. Last: and Undo
  as in Clarify. (#532)

## 1.234.0 - 2026-11-29

- Weekly review › Clarify: in Quick, two to-dos under the same line make
  that line a project, with them as its actions. Last: says so, and Undo
  takes it back. Review projects asks about the new project. (#531)

## 1.233.1 - 2026-11-29

- Weekly review › Clarify: Quick says where the lines come from, such as
  3 notes from your Journal to clarify, with no line under it. A picture
  is 3 lines tall, so the line asked about stays in view; click it to see
  it whole. Last: shows it small, not as its markdown. (#530)

## 1.233.0 - 2026-11-29

- Getting started: one welcome screen, your name and four ways in. Start
  my own list goes straight to the Journal. Getting started, at the foot of
  the sidebar, has one job per page, and each ticks itself when you do it.
  Lines inside lines shows the four outline rules, each on its own page. The
  first time you open a page, Show me round lights its parts one at a time.
  Bring notes from another app walks you through Get them out, Convert and
  Open here. The folder is asked after a few lines. The tour project, the
  getting-started strip and the page tips are gone. (#540)

## 1.232.1 - 2026-11-29

- Weekly review › Steps: Downloads folder comes with substeps too: the
  computer, the desktop, the phone and screenshots. (#539)

## 1.232.0 - 2026-11-29

- Weekly review › Steps: a step can have substeps, a checklist to tick off.
  The step you are on shows them as boxes; the last box ticks the step.
  + Add a substep adds one. Papers and Phone messages come with theirs,
  such as the inbox tray, a notebook and your wallet. (#539)

## 1.231.2 - 2026-11-29

- What's new: no two animations use the same example, so a new one never
  looks like one you have already seen. (#471)

## 1.231.1 - 2026-11-29

- Weekly review › Steps: Get clear starts with Mind dump and ends with
  Clarify, so Clarify sorts what you wrote down and what the other steps
  turned up. A list you have edited stays as you wrote it. (#538)

## 1.231.0 - 2026-11-29

- Weekly review › Steps: a step's button no longer leaves the review behind.
  The view it opens, such as Contexts, Waiting for or the Journal, has a
  strip on top: which step it is (7 of 14), the step's other places to go,
  ‹ Review, and Done, next step, which ticks the step and opens the next
  one. (#537)
- What's new: an animation waits for ▶ Play, so you can read what it is
  about first. (#537)

## 1.230.1 - 2026-11-27

- What's new: + who on a waiting-for that names nobody gets its own
  animation. The spotlight moves from the chip to the person picker and on
  to the line that now names the person. (#529)

## 1.230.0 - 2026-11-27

- Weekly review › Steps: Catch up with an AI puts every new line it finds,
  a next action, a to-do, a project or news on a project, on today's page
  under one heading, ✦ Catch-up from AI, each linked to its project. Apply
  then starts a short review of only those lines: Quick asks to do or note
  for each, then the to-dos get what they still lack, such as a context, and
  a summary takes you back. Before, a line from the AI set as a to-do could
  not be made a note. (#516)
- What's new: each new thing plays once and stops, with Play again and
  Next, so you read at your own pace. Callouts point at what each step is
  about and fade the rest. The first time you use a new thing, a note
  offers See how it works. (#516)

## 1.229.1 - 2026-11-27

- Weekly review › Projects: once you pick a person or an organisation,
  That's all is the highlighted box and has the focus, so Enter goes on.
  Before, it looked like every other box, and a pick seemed to do
  nothing. (#528)

## 1.229.0 - 2026-11-27

- Waiting for › List: a waiting-for that names nobody shows + who, on its
  row and in Weeding. It opens the person picker, and the one you pick is
  named on the line. Such a line is no longer asked for a context. (#527)

## 1.228.2 - 2026-11-27

- Waiting for › List: a line waiting on a named person, or handed to
  somebody, is no longer missing a context: no "no context" chip, no
  count in the review, no "+ context" in Weeding. One waiting on nobody,
  and your own to-dos, still ask. (#526)

## 1.228.1 - 2026-11-27

- Weekly review › Clarify: the capture bar is back on the review's card
  screens (Clarify, Actions, Projects, Natural planning). A thought that
  comes up is captured with Enter and lands on today; the review stays
  where it was. (#525)

## 1.228.0 - 2026-11-27

- Weekly review › Clarify: a new Quick way, switched at the top (All
  answers | Quick) and remembered. It shows one loose line at a time, lit
  up in its day's outline, its parent above it and its lines below, in a
  box that scrolls. It asks one thing: something to do, or just a note?
  Press T or → for a to do, N or ← for a note, Space to skip and E or a
  click to edit the words. A to do is sorted next, in Review actions.
  (#523)

## 1.227.5 - 2026-11-27

- The top bar: installed on Windows, the Done toast's Backdate, Undo,
  History and ✕ work again. The toast sat over the bar's drag strip, so a
  click there moved the window; toasts and dialogs now take their clicks
  (#398).

## 1.227.4 - 2026-11-27

- Weekly review › Actions: Still to do is written on the line as
  reviewed::, so a review picked up the next day, on another device or in
  another browser, no longer deals every action again. (#524)

## 1.227.3 - 2026-11-26

- Weekly review: a project whose next action is on a day page that links
  it, or that has a coming meeting, no longer counts as having no next
  action in the review count, Natural planning or Weeding, and Review
  projects no longer asks for one. (#23)

## 1.227.2 - 2026-11-26

- Weekly review › Actions: Open the page shows the card's page on the right
  at the card's line, marked, as in Clarify. The next card moves it to its
  own line. (#522)

## 1.227.1 - 2026-11-26

- Presenter window and AI: With presenter window opens the presenter window
  again. A browser opens one window per click, so it opens first, and
  ▶ Start presentation in it opens the slides in their own window. Your
  page stays as it is. With pop-ups allowed, both open at once. (#515)

## 1.227.0 - 2026-11-26

- Areas and sharing: Settings › Area shows a card per area right there,
  not two dialogs down: colour, type, folder, name, order and remove, with
  + New area under them. Each card sets its own area's type. (#521)

## 1.226.1 - 2026-11-26

- Weekly review › Actions: a picture on the line shows on the card, not
  its path, also for a line from another area. (#520)

## 1.226.0 - 2026-11-26

- Weekly review › Actions: Verb › All shows the line's own words. Press
  one, even a word further in, and it counts as a verb from now on. Type a
  verb the list does not have, and + Add puts it first in the line. (#519)

## 1.225.0 - 2026-11-26

- Weekly review › Clarify: the answers are numbered like a numpad, as in
  Review actions. The line sits in the middle as 5; press 5 again to skip
  it. Arrows move on the grid. (#518)
- Weekly review › Clarify: notes from a meeting go in one press. Answer 0,
  under the grid, leaves the line and every line under it as notes, at
  every level, with one undo. Lines with a tick are kept as they are.
- Weekly review › Clarify: Done already throws confetti, as it does in
  Review actions. (#442)

## 1.224.1 - 2026-11-26

- Projects › List: in the box for one field of a project, such as Done
  when, Add is now the main button. The button below says Cancel and
  saves nothing; a box you pick from says Close.

## 1.224.0 - 2026-11-25

- Weekly review › Steps: Get clear has Catch up with an AI. Pick how far
  to look back, since your last review by default, and copy its prompt to
  an AI that reads your mail, chats and meetings. Paste its answer back: you
  get one list of changes, grouped by project, each with its GTD choice set
  to the likely one. A new next action is Next, Do now, Delegate, Someday or
  Skip, with its context; a date is a Deadline or a Start date. It also
  asks for new to-dos and projects to capture, only what you promised or
  were asked to do. They come last, under To capture, with a tick only, and
  go on today's page; the review's Clarify takes them the same day. The
  prompt reads sent mail and meeting transcripts and says what counts as
  evidence. Progress with no task is a note on its project; a task someone
  else now does becomes a waiting-for. Also look for adds your own lines to
  the prompt, kept per area. A
  project left with no next action says so, with + Add next action. ↗ Email, Chat or
  Document opens where it was found, and stays on the task as its source.
  One Undo takes it all back. (#516)

## 1.223.0 - 2026-11-25

- Present a page: ▶ Present opens the slides in a window of their own,
  beside the page, so you can edit and see the talk at the same time. An
  edit on the page shows on the slide a moment later. The window opens at
  1920×1080 where the screen has room; F or ⛶ Full screen fills the
  screen. ▾ › Full screen in this tab keeps the old way, for one screen.
  When the talk ends, Show in page takes you to the line it ended at. A
  slides or presenter window still open shows the next talk. (#515)

## 1.222.2 - 2026-11-25

- Present a page: Cycle is back in the Slide layout menu for a line with
  no lines under it, and picking it marks the line again. Hiding Map there
  had hidden Cycle too. (#488)

## 1.222.1 - 2026-11-25

- Present a page: the dashed boxes that show what Alt+drag can move no
  longer stay on the slides after Alt+Tab to the presenter window. They go
  as soon as Alt is let go, in either window. (#487)

## 1.222.0 - 2026-11-25

- Present a page: on a map, a picture used on more than one line is a pin.
  It stands on the map and glides to each new line's place on its click,
  as an emoji pin does. The line's words are a label beside it that moves
  with it; Alt+drag the label to place it apart. A picture used once is
  still a card or a badge. (#488)

## 1.221.1 - 2026-11-25

- Present a page: on a Hub slide, a long word no longer runs out past its
  box. The words get smaller until each box holds its longest word whole.
  (#433)

## 1.221.0 - 2026-11-25

- Present a page: Map is in the Slide layout menu, and writes (map) on
  the slide's line. On a map, the same emoji, picture or words on a later
  line is the same thing: on that line's click it moves to its new place,
  as a 📍 pin did. Alt+drag places each one. (#488)

## 1.220.1 - 2026-11-25

- A page: a picture on an outline line now shows small, the size of a
  picture in the notepad, so the lines stay close together. Click it to see
  it full size. (#514)

## 1.220.0 - 2026-11-25

- Present a page: a line kept off the slides shows faded in the outline,
  with the lines under it, and a closed eye in front instead of the "_ ".
  Tap the eye to put it back on the slides; Undo hides it again. (#467)

## 1.219.0 - 2026-11-25

- Help: every help topic ends with Suggest a feature and Report a bug,
  in the help beside a page and in the full help. They were only in
  What's new. (#513)

## 1.218.5 - 2026-11-25

- Help: the help beside a page has an All help button at its top, which
  opens the search and the contents. On a phone the way there was a small
  ⤢ that was easy to miss. (#512)

## 1.218.4 - 2026-11-25

- Journal: Enter on an empty task line now ends the run of tasks, the way
  a list ends in a word processor. The line turns plain and no new line is
  added. Enter on a task with words still opens a new task under it. (#511)

## 1.218.3 - 2026-11-24

- Present a page: a table beside one other line is a table slide again,
  showing a row (or a column) per step. It was drawn as two sides of a
  versus, with the table as plain text.

## 1.218.2 - 2026-11-24

- The line menu and toolbar: on a computer, the tools for the line you
  write get a row of their own just above it, so the words keep the whole
  width and no words sit under the tools. The page scrolls by that row, so
  the line stays where you clicked. The tools sat at the end of the line and
  left room for one word per row. Slide layout has
  its own button now, and its list drops straight down from it; Format holds
  only text. (#395)

## 1.218.1 - 2026-11-24

- Present a page: an embedded page, {{embed [[Page]]}}, such as one made
  with /embed, now shows on its slide as that page: its title, with its
  lines under it. It showed as the words "{{embed Page}}". (#470)

- Phone and PC: on a phone, Allow access now sits on the right, just below
  the middle, where the browser's own Allow comes up next. Reconnecting a
  folder is two taps in the same place. (#490)

## 1.218.0 - 2026-11-24

- Waiting for › List: paste their reply on any line, or in Capture, and it
  is found there too. It goes in as text, and a note names the tasks and
  what would change: done, a due date they gave, their words as a note.
  Apply makes the changes; Undo takes them all back. Keep as text changes
  nothing. (#373)

## 1.217.0 - 2026-11-24

- Getting started: bring your notes from Obsidian, Dynalist, Logseq or
  WorkFlowy. When you start your own, the first Journal asks "Coming from
  another app?". Pick yours to see the steps and download the importer.
  The Welcome screen now says "Someone invited me to a GroupToDo folder",
  so it is not read as being told about the app. (#458)

## 1.216.0 - 2026-11-24

- Present a page: learn Present by presenting it. Its help is now four
  short topics with pictures: the basics, layouts and charts, notes and
  pictures, and the presenter window. Each has Open the Present tutorial,
  which makes a page in the area. Each slide on it shows one layout, a
  chart, a table or a quote, and its notes say how it is written. (#484)

## 1.215.1 - 2026-11-24

- Present a page: a reference to a line reads as that line's words on the
  slide, and an embed brings its line and the lines under it into the talk.
  An edit on the slide changes the line where it is written. One whose line
  is gone shows nothing, and the presenter window says so. (#470)

## 1.215.0 - 2026-11-23

- Journal: where you left off is kept in the area's folder, so it is the
  same on every device that opens it. The Journal still opens first, with
  ▸ Continue on top, saying which device and when. One click opens that
  page at your line. It goes once you go somewhere. (#492)

## 1.214.0 - 2026-11-23

- Present a page: holding Alt on a slide also shows the time since you
  started and ◉ Camera, top-left. One click turns your camera on or off,
  with no presenter window needed. A click on the time starts it
  again. (#485)

## 1.213.0 - 2026-11-23

- Present a page: a line with no words, only a picture in its notepad or
  on the line, is a bullet of its own. The picture comes in on its turn,
  in its place in the list, with no marker, and is not dimmed after. It
  was left out of the talk. (#491)

## 1.212.3 - 2026-11-23

- Present a page: an area's slides.css that gives slides a background,
  such as a coloured title slide, no longer hides your camera. While you
  are big or beside the words the slide's background gives way, and the
  bubble sits over the slide. (#485)

## 1.212.2 - 2026-11-23

- Present a page: Big on a slide with a picture now shows you, not the
  picture, and you are dimmed once behind the title, not twice. A real
  camera came out nearly black there. (#485)

## 1.212.1 - 2026-11-23

- Present a page: on a slide whose picture fills it, such as a (map)
  slide, your camera now comes in over the whole slide after the picture.
  It sat in the left strip, under the words, so the picture faded to
  nothing. (#485)

## 1.212.0 - 2026-11-23

- Present a page: your camera can be one layer through the talk. Shift+C,
  or Camera in the presenter window, turns it on; it is off by default.
  The slide picks where you are: big behind a title alone, in the
  picture's place after the picture has shown, a bubble in the corner on
  other slides. C, or the Camera strip in the presenter window, picks
  Big, Side, Bubble or Off for this slide. The presenter window shows you
  mirrored, with your notes right under. (#485)

## 1.211.0 - 2026-11-23

- Present a page: the presenter window runs the talk by mouse or touch.
  Its Next box is a button that goes on, with a small ‹ Back beside it.
  ⏱ Count down… in its bar starts the waiting screen without leaving the
  slides, and while it counts down, Start the talk begins. (#489)

## 1.210.2 - 2026-11-23

- Present a page: a top line's slide no longer shows the page's title
  above its own. The page title rises from the first slide and fades.
  A slide inside another still says where it is from. (#431)

## 1.210.1 - 2026-11-23

- Present a page: Alt+drag on a slide's picture crops it again. The
  picture's shade lay over it and caught the press. (#487)

## 1.210.0 - 2026-11-23

- Present a page: (map) puts a line's picture behind the whole slide,
  such as a map. A picture line under it is a card about a person, a
  logo with a name is a badge, and a line that starts with an emoji,
  like 📍 Oslo, is a pin. Pins come with their card or badge and stay;
  pin lines in a row are one pin that moves on each click. Alt+drag
  puts each pin in place. (#488)

## 1.209.0 - 2026-11-23

- Present a page: hold Alt on a slide to place its parts. Alt+drag a
  line or the title, and it snaps to the middle and the thirds. Alt+drag
  the picture to choose what its crop shows. Alt+click and Alt+arrows
  nudge. The places are kept on the lines, and ↺ Reset slide takes them
  off again. (#487)

## 1.208.1 - 2026-11-23

- Present a page: a picture in a line's notepad, such as its slide
  picture, shows as a small thumbnail inside the page instead of full
  size. A click opens it whole. (#476)

## 1.208.0 - 2026-11-23

- Present a page: ▶ Present ▾ › Count down to the start… opens a
  waiting screen. A broad band counts down to the time you pick. Above
  it, the lines under a (waiting) line show in turn, such as an ad for
  your next course, with a QR code for its link. → starts the talk.
  (#486)

## 1.207.0 - 2026-11-23

- Present a page: Copy for AI › Slides copies a prompt that tells your
  AI how slides are written here. Paste its answer back and Make the
  slides puts them under the line. Pictures in the area's assets/slides
  folder are picked by their names, and names that say nothing are
  listed to rename. A cycle with too few lines, a 2×2 without four or a
  missing picture gets a red bullet. Plan with AI (Alt+A) is now Copy
  for AI › Plan. (#483)

## 1.206.0 - 2026-11-23

- Present a page: lines that end in a number, like 2024 2600, become a
  line chart on their slide, with the numbers on it. Each → adds a
  point. The bullet above them shows a faint chart icon, since it is a
  guess. Write (bar) or (pie) to change it. The same words on the line
  above a table draw the table as a chart. One to four amounts or
  percents stay a scorecard. (#482)

## 1.205.0 - 2026-11-23

- Present a page: one word in front of a line sets how its lines are
  drawn, such as (pyramid) What creates value. Type ( at the start of a
  line to pick it from a list; letters narrow it. Off the line, the
  bullet shows the layout's icon. Format › Slide layout writes the word
  too. Old marks on each line still work, and Tidy slide marks in ⋯
  beside the title turns them into words. (#481)

## 1.204.1 - 2026-11-23

- Present: a cycle keeps clear air between its boxes, the same between
  each box and the next, and each arrow runs in that air, never under a
  box's words. The ring widens only as much as it needs; if that is not
  enough, the words get smaller. (#479)

## 1.204.0 - 2026-11-23

- Journal: a meeting from your calendar keeps its Teams, Zoom or Meet
  link. Its line has Join, which stands out from 5 minutes before the
  meeting until it ends; before that it shows on hover or focus. The
  meeting reminder has Join too. (#480)

## 1.203.7 - 2026-11-23

- Present a page: in a cycle, boxes may touch, but no box lies over
  another box’s words. When long lines would, the ring first grows wider,
  up to the slide’s width; only if that is not enough do the words get
  smaller.

## 1.203.6 - 2026-11-23

- Journal: an Overlaps pill with a long meeting name is cut with … in its
  own half of the line, so it never lies over the meeting’s words. The
  whole name shows on hover.

## 1.203.5 - 2026-11-23

- Present a page: **bold**, *italics*, ==highlight== and ~~strike~~ on a
  line show on the slide as they do in the outline, in every layout and in
  the presenter view. The marks themselves still stay out of sight.

## 1.203.4 - 2026-11-23

- Settings: a calendar meeting moved from your own area to another area
  stays there. It used to vanish after a reload or two, as the next sync
  took it for a meeting gone from the calendar. It now keeps up with the
  calendar where you put it: a new time, a cancel, or its end.

## 1.203.3 - 2026-11-23

- Present a page: the page title keeps its own color all the way up, and
  the title slide stays behind until the next slide is in, so no slide
  stylesheet can make it vanish on the way. When a slide's title moves up
  for its first line, it takes the new color at once. (#431)

## 1.203.2 - 2026-11-23

- Present a page: a title on its way to a new place takes on the color of
  the place it lands, so an area's slide stylesheet that colors the next
  slide like the title no longer hides it on the way. (#431)

## 1.203.1 - 2026-11-23

- Present a page: from the title slide, the page title now moves up letter
  by letter into a small line at the top of the next slide, and stays there,
  instead of fading out. Each top line's slide shows the page's name there.
  (#431)

## 1.203.0 - 2026-11-22

- Present a page: a picture dropped on a line can be the slide's picture.
  The note after the drop has Use as slide picture; the line's ☰ menu has
  Use picture on the slide; a picture you open has Use on the slide. Each
  moves the picture into the line's notepad, where Present shows it.
  Ctrl+Z puts it back. (#476)

## 1.202.6 - 2026-11-22

- Present a page: when a title moves to the top and its line breaks
  change, each letter now slides on its own to its new place, the way text
  reflows when you widen or narrow the editor. No jump and no fade: the
  title is whole when the letters land. (#431)

## 1.202.5 - 2026-11-22

- Weekly review › Clarify: a line or to-do with no words, only spaces or
  one letter is left out of Clarify, Review actions and Next actions. It is
  not an action yet, so it takes no card and no row. It stays on its page.
  A lone digit, such as `5`, still shows.

## 1.202.4 - 2026-11-22

- What's new: above each animation it now says what it shows, and under
  that each step as it plays. The first line, before anything moves, is a
  short intro. (#471)

## 1.202.3 - 2026-11-22

- Contexts: the widget files no longer wait for the whole folder, which took
  many minutes on a phone. They are written as soon as the active projects
  are in, and brought up to date as the rest comes in. Until it is all in, no
  widget file is taken away, and a tick whose page is not read yet waits for
  it. (#474)

## 1.202.2 - 2026-11-22

- Vault and sync: the last read of a big folder on a phone no longer goes on
  for many minutes. Files that did not answer in time were tried again one
  at a time, and a file that could not even be found could hold the read for
  good. Now they are tried again four at a time, and finding a file has a
  time limit too. The Save log says how many were tried again. (#181)

## 1.202.1 - 2026-11-22

- Contexts: the widget files are written as soon as the area's pages are all
  in. Asked for at start-up, while the folder was still being read, they
  waited for a save that might not come, so no Widgets folder showed up. Each
  widget step is now in the Save log. (#474)

## 1.202.0 - 2026-11-22

- Contexts: every context now has a widget file for your phone's home
  screen, with nothing to set up. GroupToDo keeps a Widgets folder in your
  folder with one file per context, such as @Home.md and @Home - Kitchen.md,
  each holding what you can do there, overdue first. Add the ones you want in
  a widget app such as Obsidian Widget. Tick a line there, and it is done in
  GroupToDo too the next time it opens. (#474)

## 1.201.7 - 2026-11-22

- Sense where I am: at start-up it waits until all of the area's pages are
  in. On a phone it guessed the place before the contexts and templates were
  read, made a context page from nothing and said "Missing 8/c.md", though
  the folder has it. (#475)

## 1.201.6 - 2026-11-22

- Links and aliases: a link opens its page in about 3 seconds on a phone.
  The page is read alone, first, and drawn; today's page, the settings and
  the projects follow behind it. (#474)

## 1.201.5 - 2026-11-22

- Links and aliases: a link opens its page in seconds, as soon as that page
  is read, not after a big folder has been listed, which took minutes on a
  phone. (#474)

## 1.201.4 - 2026-11-22

- Links and aliases: a link opens straight at its page. Until the page is
  in, the screen says where it goes, "Opening Kitchen renovation at
  “Measure the window”…", and never shows the Journal in between. (#474)

## 1.201.3 - 2026-11-22

- Links and aliases: a link to a page or a line no longer ends on today's
  Journal while the area is still coming in. It waits for its page, then
  opens it at the line, or says the page is not there. Each step goes into
  the Save log. (#474)

## 1.201.2 - 2026-11-22

- Links and aliases: a link to a page or a line (Copy link) now opens even
  when it starts the app in a new tab, as on a phone. The linked page is read
  first, with today's, so it no longer waits for a big folder to be listed
  and said the page was not there. (#474)

## 1.201.1 - 2026-11-22

- Journal: the day's name now stands on the line of Back and Forward, not
  below them. The ‹ and › for the day before and after, and the date box
  between them, stay at one spot from day to day, so a click lands where
  you aimed. In the past or Ahead now comes after them. (#473)

## 1.201.0 - 2026-11-22

- What's new: each new thing now plays a short animation on top, drawn by
  the app itself, one after the other. Use ‹ › or a dot to pick one, and ⏸
  to stop it. The thing shown is underlined in the list below. With reduced
  motion, each shows still. (#471)

## 1.200.2 - 2026-11-22

- Present a page: the hub in a hub-and-spoke slide is always a circle, with
  at least 5 px between its words and the edge. A long title gets smaller
  to fit. The card for a spoke's lines no longer covers the spokes beside
  the hub. (#433)

## 1.200.1 - 2026-11-22

- Present a page: from the page title to the first slide, the title now
  glides up to the top and fades there, and the next slide comes in under
  it. It no longer slides away past the new heading. A long title that
  moves to the top keeps its line breaks on the way, so it is never cut
  off at the edge. (#431)

## 1.200.0 - 2026-11-22

- Links and aliases: a line that opens with a known person and a colon,
  such as `Anna: send the budget`, offers Add wait and link Anna on the
  wavy line under the name. Take it, and the name is linked and the line
  waits on Anna. Ignore it, and nothing changes. (#455)

## 1.199.1 - 2026-11-21

- Keys on a line: while you write in a table, its Row, Column, alignment and
  Reveal buttons have their own row under the header, so they no longer
  cover the words beside the line tools. (#469)

## 1.199.0 - 2026-11-21

- Present a page: paste a table from Excel, Word, a web page, or text in
  columns (tabs, commas, semicolons, | or spaces), and it becomes a Markdown
  table. Keep as text in the message pastes it as lines instead. In Present
  a table is a slide of its own: the header first, then a row per →. Reveal
  Rows | Columns on the table bar brings it in a column at a time instead,
  and the table remembers it. (#469)

## 1.198.2 - 2026-11-21

- Weekly review › Steps: once Weekly review shows in the sidebar, it stays
  until you mark a review done. Then the end screen says it leaves the
  sidebar, and it slides out when you leave the review. (#450)

## 1.198.1 - 2026-11-21

- Weekly review › Steps: Weekly review shows in the sidebar only when it is
  due, after a week, or when more than 30 of your actions wait to be sorted.
  Projects always has it. (#450)

## 1.198.0 - 2026-11-21

- Getting started: Outlines are the heart of GroupToDo, so the welcome now
  shows how they work. Lines inside lines plays four short rules on a small
  outline: Tab puts a line under another, a line gets the project and date
  of the line above, the top line gathers every to-do under it, and Next
  shows the deepest step first. It comes right after you start your own area
  or join one.

## 1.197.3 - 2026-11-21

- Areas and sharing: Once you have been through the welcome screen, every
  area's folder remembers it. Open the same folder in another browser and
  GroupToDo starts straight away, without asking again.

## 1.197.2 - 2026-11-21

- Present a page: The talk now follows your outline, line by line. The
  page title is a slide of its own, and each top line comes after it in its
  place. A line with nothing under it shows big and centered. A timeline or
  other drawing stays one slide. (#431)

## 1.197.1 - 2026-11-21

- Present a page: Double-click works in the presenter window too, and no
  caret blinks on the slides any more. It shows only in a line you are
  editing. (#466)

## 1.197.0 - 2026-11-21

- Present a page: Fix a typo without leaving the talk. Double-click a line
  on a slide to edit it, with its links and tags. Enter or Save puts it on
  the page, Esc leaves it as it was. Keys type while you edit, so the talk
  stays on that slide. (#466)

## 1.196.0 - 2026-11-21

- Present a page: Give a talk straight from your notes, without making slides.
  Point at ▶ Present to see a small preview, and pick where to start: last
  time, the top, or your own line. Click a choice to open the talk there.
  Pictures in a bullet's notepad show beside it while you speak. A hub's
  spokes show their lines in a card. Task lines and lines that start with
  `_ ` stay off the slides, so you can add notes for improvement and hide
  unfinished points; ☰ › Hide in Present does this for you. Links show as
  plain words. (#465)
- Weekly review › Review actions: A project with many steps that can start
  now gets put in order first, so you only deal with what truly comes next.
  One card asks "Does it wait for another step?" for each step. "They can all
  go at once" remembers your answer. A linked project shows its name on the
  card. (#462)
- States and Waiting for: Change many lines at once. Pick them, then press
  Alt+T for tasks or Alt+N for notes. (#411)
- The line menu and toolbar: The ☰ menu stays where you can use it. It no
  longer spills over the sidebar, and in the Journal it sits in its own
  lane. (#413)

## 1.192.0 - 2026-11-20

- Weekly review › Clarify: drag over lines in the day page beside the card
  to give them all one answer, such as To do or Leave it as a note. Project
  makes one project: the first line names it, and the others become its
  steps. Undo that takes the whole group back (#460).

## 1.191.5 - 2026-11-20

- Weekly review › Clarify: a line under a folded line is unfolded to in the
  day page beside the card, marked and scrolled into view (#376).

## 1.191.4 - 2026-11-20

- Weekly review › Clarify: the answers stand above the line's card, at one
  spot. The card changes height from line to line, so the buttons no longer
  move under your finger (#461).

## 1.191.3 - 2026-11-20

- Journal: Back and Forward stand top left, at exactly the same spot as on
  every other page, so one click takes you back to where you were (#446).

## 1.191.2 - 2026-11-20

- A page: a click on a line in Linked references opens the page it is on, at
  that line. While you write in one, the label reads `Editing: "Page name" ·
  Open`, and Open opens that page.

## 1.191.1 - 2026-11-20

- Weekly review › Clarify: the line you are asked about shows again in the
  day page beside the card. The new list of who else is here had hidden it.

## 1.191.0 - 2026-11-20

- A page: pages pinned to the sidebar are kept on your own person page, as
  `pins::`, so they follow you to every device and stay after a reload, an
  area rename or a page rename. Pins this browser held move there once (#33).

## 1.190.0 - 2026-11-20

- Keys on a line: ▾ at the top left of a Shift+Enter note box folds it to
  one quiet line, "▸ 3 lines". ▸ or Shift+Enter opens it again. The file
  keeps it folded, and Copy text leaves a folded box out (#392).

## 1.189.4 - 2026-11-20

- Areas and sharing: on a phone, who else is in the area no longer takes a
  row of its own under the bar. ☰ shows how many, and the sidebar lists
  them at the top; tap one to open their page (#408).

## 1.189.3 - 2026-11-20

- Present a page: ▾ beside ▶ Present drops down under itself with just
  With presenter window, not a box in the middle of the screen.
  ☰ › Present from here goes on through the lines after it (#431).

## 1.189.2 - 2026-11-20

- Present a page: on a curve, a long first line no longer runs across the
  y axis. Its words start at its peak and run right (#433).

## 1.189.1 - 2026-11-20

- Present a page: every step's arrow is as big as the biggest, and so is
  every bubble round a hub, each with its spoke in sight. A curve's last
  line stays flat (#433).

## 1.189.0 - 2026-11-20

- Areas and sharing: see who else is in the area. Their initials sit top
  right; a click lists who is on which page and opens it, and a page
  someone else has open says so under its title. serve.py hears a beat
  every ten seconds; a plain folder keeps one small file per person in
  .here/ (#408).

## 1.188.0 - 2026-11-19

- Links and aliases: a known name that is not linked yet, such as a first
  name or an alias, gets a quiet wavy line on the line you are in or point
  at. Click it, or move to it with the arrow keys, and Enter links it
  (#428).

## 1.187.0 - 2026-11-19

- Areas and sharing: on a computer every area is a chip in the top bar.
  One click shows or hides it, and New things go to picks where new tasks
  land. Settings, Area now holds each area's colour, New area, Manage areas
  and Invite somebody. A phone keeps the area menu (#436).

## 1.186.3 - 2026-11-19

- Vault and sync: serve.py no longer prints tracebacks when the browser
  closes or reloads before an answer, and such a calendar is no longer
  reported as failed (#451).

## 1.186.2 - 2026-11-19

- Vault and sync: serve.py keeps an earlier version at most every ten
  minutes, and only when more than spaces or capitals changed (#407).

## 1.186.1 - 2026-11-19

- Vault and sync: serve.py keeps an earlier version each time you leave a
  line you changed by more than spaces or capitals, instead of one every ten
  minutes (#407).

## 1.186.0 - 2026-11-19

- Vault and sync: serve.py keeps earlier versions of each page in the
  .history folder, one every ten minutes and always one before a page is
  deleted. The last 20 per page stay, for up to 30 days (#407).

## 1.185.3 - 2026-11-19

- Hold and until: Projects, All lists projects on hold too, each with its
  day or "no date". Statuses shown has an On hold chip to put them away (#444).

## 1.185.2 - 2026-11-19

- Templates: a project made from a template is a copy of it. Headings and
  notes stay as they are, a note box comes along, and only tasks become
  steps, with their state kept. A template of plain lines still makes them
  tasks (#435).

## 1.185.1 - 2026-11-19

- Events and feelings: the Feelings Wheel opens without the space too.
  Type =fru and pick Frustrated: the line reads = Frustrated (#214).

## 1.185.0 - 2026-11-19

- Weekly review › Steps: Weekly review has its own item in the sidebar,
  under Projects. It shows a number when the review is due. Hide it in
  Settings › Sidebar if you do not want it (#450).

## 1.184.2 - 2026-11-19

- Your page: the GroupToDo logo now sits level with your picture at the
  top of the sidebar, not lower down beside the text (#447).

## 1.184.1 - 2026-11-19

- The line menu and toolbar: what a long paste can become is offered right
  under the pasted lines, in the page, not in the corner. It pushes the
  lines below down rather than covering them, and stays through a redraw
  (#449).

## 1.184.0 - 2026-11-19

- The line menu and toolbar: paste an email or a chat of 4 lines or more,
  and the offer that appears has Plan it with an AI too. It opens the same
  dialog as the line menu, with the pasted lines in the prompt, so a thread
  becomes a project with one next action without picking the lines first
  (#449).

## 1.183.0 - 2026-11-19

- Areas and sharing: a new area can go straight into a free serve.py
  folder, as Server folder under Stored in. An area already in a server
  folder can move to another free one. A browser area moving into a folder
  that already holds pages asks first whether to bring its pages along. A
  browser that cannot open folders is offered the server folder at the start
  too (#432).

## 1.182.2 - 2026-11-19

- Journal: Back, Forward and Light or dark are back on a wide screen. They
  went with the top bar; now Back and Forward stand at the left of the
  day's heading, Light or dark at its right (#445).

## 1.182.1 - 2026-11-19

- The line menu and toolbar: To area is on the line menu too, as on the bar
  under picked lines. It moves the line to another area (#443).

## 1.182.0 - 2026-11-19

- A page: drag a page pinned in the sidebar onto a line in the Journal or
  on the page you are on, and a line linking it goes in below (#448). A bar
  shows where it lands. Dropped on + New line, it goes last.

## 1.181.0 - 2026-11-19

- Your page: your picture now sits at the right of the sidebar's head, as
  a button of its own that opens the page. The GroupToDo logo stands at the
  left, with the version under the name; it opens What's new (#447).

## 1.180.0 - 2026-11-19

- Weekly review › Clarify: a new answer, Note for a responsibility, keeps
  the line as a note and links the responsibility it is for (#437). A line
  under one already is dealt at once. The To do answer now says you sort it
  next, in Review actions (#438).
- Weekly review › Actions: Not an action asks what it is instead: a
  project, a note, or a note for a responsibility (#439). On a new day the
  review starts again at Still to do, not in the pass you left it (#441).
  Done already throws confetti, and every tenth one this week a big burst;
  Celebration: off keeps it quiet (#442).
- Journal: a day page lists the projects with its date in their title, or
  on a line that links them, under Projects on this day (#440). Nothing is
  written on the day.

## 1.179.1 - 2026-11-19

- Organisations › List: pages in a folder called O/, with a capital letter,
  now move to o/ when the area opens, and every [[O/...]] link becomes
  [[o/...]] (#434). So their names are offered again while you type. On
  Windows and Android, where O/ and o/ are one folder, the move no longer
  deletes the page it moved.

## 1.179.0 - 2026-11-19

- Present a page: a drawn slide (steps, pyramid, cycle, curve and the rest)
  no longer shows its parts before they come (#433). Each part comes in on
  its turn and stays, dimmed. A layout holds up to nine lines a slide, and
  more are shared out evenly: ten is five and five, not nine and one. On a
  page you have presented, or one with slide marks, the outline gives a red
  bullet to each line past the fifth on a slide; pointing at it says why.

## 1.178.2 - 2026-11-18

- Present a page: with several lines picked, the bar under them has Slide
  layout ▾ (#433). The pick marks the picked lines, Steps numbering them in
  order; a picked line with lines under it marks those, as the line tools do.
  The lines stay picked, and one Ctrl+Z takes the pick back.

## 1.178.1 - 2026-11-18

- Present a page: Format › Slide layout picks how a slide draws its lines
  (#433): Auto, Steps, Timeline, Cycle, Pyramid, Hub, Curve, Versus or
  2×2, and Scorecard. On a line with lines under it, the pick marks those
  lines; the menu shows each mark and ticks the one in use. The same pick
  again, or Auto, takes the marks off, and Ctrl+Z takes a pick back.

## 1.178.0 - 2026-11-18

- Present a page: slides are drawn by their marks (#433). Lines starting
  `1.` are steps, `->` a timeline, `(o)` a cycle, `^` a pyramid, `.` a hub,
  `~` a curve, and `|` versus or a 2×2. Lines with amounts or percents
  are a scorecard, one `>` quote a large quote with its author, and
  `::grid` in the title makes cards. The whole shape shows faintly and
  each → lights the next part. The marks are no longer shown as text.
  Top lines with nothing under them are bullets on the first slide, and
  more than five parts go on to a next slide. Lines without marks look
  as before. The demo has a Slide layouts page to try it on.

## 1.177.2 - 2026-11-18

- Present a page: groundwork for slide layouts (#433). A slide can now be
  read as steps, a timeline, a cycle, a pyramid, a hub, a curve, versus, a
  2×2, a scorecard, a quote or a grid, from a mark at the front of its
  lines, a word in its title or numbers on every line. Nothing is drawn
  differently yet; slides look as before.

## 1.177.1 - 2026-11-18

- Present a page: a line with lines of its own is no longer shown as a
  bullet first and then slid in from the right. → takes you straight into
  it: the line grows from its place into the title of its slide, like a
  page's title. After its last line the title shrinks back into its place,
  now done, and the next bullet comes (#431).

## 1.177.0 - 2026-11-18

- Present a page: focus on a line and ▶ Present ▾ in its trail shows just
  that line as slides (#431). The first bullet fades in once the title has
  moved to the top. Every move and fade is eased in and out and takes twice
  as long, so it is calm to watch.

## 1.176.0 - 2026-11-18

- Present a page: a slide now opens with its title alone, over its picture
  on the whole screen. With the first line the picture moves to the left 30%
  and the title, smaller, to the top; every line already has its place and
  comes out of the black, so nothing jumps (#431). The next slide comes up
  from below; a line's own lines come in from the side. ▶ Present ▾ is on a
  Journal day too, and ▾ or ☰ › Present from here open the presenter window.

## 1.175.0 - 2026-11-18

- Present a page: ▶ Present beside Focus shows a page as slides, for a
  quick talk (#431). Each top line is a slide and its lines come one at a
  time; the one before steps back. →, Space or a clicker walks the outline in
  order, down into a line's lines and back up. Notepad text is your notes, a
  picture there the cover. P opens a presenter window with notes, what comes
  next, a timer and all slides. White on black, or your own slides.css. On a
  phone the buttons under a page's title wrap onto a second row.

## 1.174.0 - 2026-11-17

- A page: lines under Linked References are the real lines, written in place,
  in the side panel too. While the caret is in one, a red box and
  "Editing on <page>" say which page you are changing. The page's name opens
  that page at the line, not at the top. Somebody else's day page stays
  read-only. (#425)

## 1.173.0 - 2026-11-17

- The line menu and toolbar: drag a line's bullet to move it. The edge of
  another line drops it before or after that line; the middle puts it under
  it. A phone holds the bullet first. A click on the bullet no longer zooms:
  🔍, or ☰ › Focus on this line, does (#423).

## 1.172.2 - 2026-11-17

- Journal: Help stays in sight in Focus, bottom right, on a phone too (#421).

## 1.172.1 - 2026-11-17

- Keys on a line: Copy text (Alt+X) also copies the note box under the line,
  without its fence lines (#392).

## 1.172.0 - 2026-11-17

- Templates: + From a template, in Projects and Pages, starts something from
  a template (#420). Write a book is the first: Book is no longer in Settings,
  so the app stays plain until you want it. Your own project templates are
  there too, and Import a file… brings in a checklist or template written as
  a Markdown list. A book you already have works as before, and nothing in
  its files changes. Its settings are under Edit on the book.

## 1.171.5 - 2026-11-17

- Keys on a line: a table you write in has Row and Column buttons that list
  their commands at once, and three alignment toggles for the caret's
  column, the one it has pressed. The Table button and its extra step are
  gone. (#281)

## 1.171.4 - 2026-11-17

- Journal: a task you add on another page, such as a project, is now
  listed under Linked References at the foot of the day's page, as on
  every other page. The live copies 1.171.0 put on today's page are taken
  away again; their tasks stay listed. (#430)

## 1.171.3 - 2026-11-17

- Keys on a line: while you write in a table, the | --- | line under the
  header is hidden. The file keeps it; set alignment from the Table menu.
  (#280)

## 1.171.2 - 2026-11-17

- A page: a click in a long line that wraps now puts the caret where you
  clicked. Before, the line's tools could open under the pointer as the line
  took focus, and the caret went to the start of the line. (#138)

## 1.171.1 - 2026-11-17

- Journal: a task typed on a project page now shows on today's page too.
  Before, only a line that was a note first got there; a line made a task
  as you type "TODO ", or opened with Enter under a task, did not. (#430)

## 1.171.0 - 2026-11-17

- Journal: a task you add straight to a project, on its page or with Add
  next action on its card, also shows on today's page as a live copy. Tick
  it there and it is ticked in the project. The task stays in the project,
  and the day page gets it once. (#430)

## 1.170.3 - 2026-11-17

- Journal: History has the button beside the saved line at the bottom of
  the sidebar. Focus stands in the top right corner of the Journal and of a
  page, and Leave focus takes the same corner. On a computer, Help waits in
  the bottom right corner, under the Timer. (#323)

## 1.170.2 - 2026-11-17

- Projects › List: a line on a project card, such as the organisation, the
  next action, the outcome or a date, opens its field only when you click its
  words. Click beside them and the project opens in the sidebar, as anywhere
  else on the card (#429).

## 1.170.1 - 2026-11-17

- Journal: Focus has its own button, beside the saved line at the bottom of
  the sidebar. In Focus the same corner shows Leave focus, plain to see, so
  Esc is no longer the only way out. In the Journal, Focus keeps only the
  area you write in, in the middle of the screen. (#323)

## 1.170.0 - 2026-11-17

- Journal: the example in the day page tip now plays as it would be typed.
  You see the app offer Ada after two letters, Ctrl+Enter go from TODO to
  WAIT, and Tab indent a step, with the key named in a strip under it. It
  plays once a session, ↻ Replay plays it again, and with animations turned
  off in the system you see the finished example only (#427).

## 1.169.10 - 2026-11-17

- Journal: the tip on today's page is shorter. It is titled "Capture
  everything as it happens", lists its four keys one per row, shows one
  example and closes with Got it (#424).

## 1.169.9 - 2026-11-17

- The line menu and toolbar: on the line being written, the words keep the
  first row beside the line tools. Status, running time, due date and other
  chips go to the row below instead of pushing the words down (#414).

## 1.169.8 - 2026-11-17

- Vault and sync: a folder pick that brings no folder back now says "No
  folder. Picked one? The browser may block it." Edge on a work PC can refuse
  a company OneDrive folder after you pick it, and that looked exactly like
  Cancel. Save log explains it, and Help says what to try.

## 1.169.7 - 2026-11-16

- Vault and sync: choosing a folder writes every step to Save log: what the
  browser gave back, how long it took, and where it stopped. A folder that
  cannot be read now says so, instead of leaving the area "browser only"
  without a word (#419).

## 1.169.6 - 2026-11-16

- Links and aliases: the Use title offer sits under the line, lined up with
  its words. With all the line tools open it no longer squeezes a pasted
  link into a narrow column (#415).

## 1.169.5 - 2026-11-16

- The line menu and toolbar: Side panel has a clearer icon, a page with a
  panel strip at its right and > sending the line into it (#409).

## 1.169.4 - 2026-11-16

- Ways to run GroupToDo: a new app icon, a G of folded blue ribbon standing
  on a flat base, lighter at every fold.

## 1.169.3 - 2026-11-16

- Links and aliases: the Use title offer for a pasted link sits on its own row
  under the words, instead of over a long line's words (#415).

## 1.169.2 - 2026-11-16

- States and Waiting for: Alt+T makes a line a task and Alt+N makes it a note.
  Pressed twice, neither turns the line back. The toolbar's Type still
  switches (#411).

## 1.169.1 - 2026-11-16

- The line menu and toolbar: the ☰ menu of a line low on the screen moves up
  to show whole, instead of scrolling (#413).

## 1.169.0 - 2026-11-16

- The line menu and toolbar: Format, behind ＋ on the line, makes a note a
  heading (H1 to H3), a quote or a table, and picked words bold or italic,
  without knowing markdown. A task offers only Bold and Italic. The task side
  panel has the same choices over its notes (#416).

## 1.168.10 - 2026-11-16

- Links and aliases: a pasted YouTube, Vimeo, X, Spotify or SoundCloud link
  offers its title again. The page was not allowed to ask those sites; now
  it is, and titles for pasted links are on until you turn them off (#415).

## 1.168.9 - 2026-11-16

- The line menu and toolbar: ＋/− on the line is a toggle that is kept. Open
  it once and every line shows all its tools until you fold them again (#410).

## 1.168.8 - 2026-11-16

- The line menu and toolbar: a click on the ☰ left of a line opens its menu
  beside the ☰, to its left where there is room, not out at the end of the
  words (#413).

## 1.168.7 - 2026-11-16

- The line menu and toolbar: while the line tools are open, ＋ shows −, so
  you can see a second click folds them away (#410).

## 1.168.6 - 2026-11-16

- The top bar: installed on Windows, the empty strip above the Journal
  drags the window, and a page opened at the side and toasts start below
  the window's own buttons, so its ✕ is in reach (#398).

## 1.168.5 - 2026-11-16

- States and Waiting for: after Alt+1 makes a line a project, the caret is
  back in the line, so you can go on typing without a click (#412).

## 1.168.4 - 2026-11-16

- Vault and sync: serve.py now merges a page two people saved, instead of
  keeping only the last save (#406). A TODO template with a to do line in
  it no longer stops an area from opening.
- Routines: routines, checklists and templates are one list, Checklists (#405).
  A routine is a checklist with a rhythm, and a template one that makes a new
  project. Its chip says which: as needed, weekly, or new project. Task types
  and word lists sit apart under Line vocabularies, since you open them rather
  than run them. Nothing in your folder changes.

## 1.168.3 - 2026-11-16

- The line menu and toolbar: point at a line and ☰ and 🔍 show to the left
  of it. ☰ opens the line menu, 🔍 zooms in on the line. The ⋯ at the line's
  end is gone; a phone keeps ☰ there (#395).

## 1.168.2 - 2026-11-16

- The line menu and toolbar: the ⋯ after the line's tools sits level with
  them on a long line, not lower down (#395).

## 1.168.1 - 2026-11-16

- The line menu and toolbar: a long line flows around the tools on it (#395).
  Only its first row makes room for them; the rows below use the whole width,
  so the line keeps its shape while you write.

## 1.168.0 - 2026-11-16

- Links and aliases: a pasted YouTube, Vimeo, X, Spotify or SoundCloud link
  can show its title (#404). Turn it on in Settings > Integrations > Titles
  for pasted links. After a paste, Use title "…" at the end of the line makes
  the link read as the video's or post's title. ✕ keeps the bare link. Off by
  default, since the link is sent to that site to ask for the title.
- Journal: a task made on a phone, with Type in the toolbar or a double tap
  on the bullet, offers # Project? too, as a typed one does (#401).
- Vault and sync: on a big folder your active projects show right after
  today's page (#181). Only the folder 1 / Active is looked at first, so each
  project shows by its file name at once, then its lines fill in. The rest of
  the folder is listed after that.
- States and Waiting for: on a phone a tap on a note's bullet zooms in at
  once again, and a double tap zooms too (#400). It no longer makes the note
  a to do; the toolbar's Type does that. A double click with a mouse still does.
- The line menu and toolbar: a double tap on the toolbar's Type button makes
  a note a to do (#403), as Alt+T does. One tap still opens the Type menu.
- States and Waiting for: a double tap on a note's bullet makes it a to do on
  a phone too (#400). The taps are timed by the app, and the screen no longer
  zooms on them.
- States and Waiting for: tell them it is done (#402). Tick off a task that
  names a person or organisation, or sits in a project with people to tell,
  and the Done toast offers Tell. The note says I finished and the day; an
  earlier day set there backdates the task. Share opens the share sheet for
  Teams, chat, mail or messages. Recently done offers Tell too, and a
  finished project's Notify is now the same Tell.
- Journal: a new task on a day page that is not under a project offers
  # Project? at the end of the line (#401). Type to find a project, the
  busiest this week on top, or name a new one. The task goes under the
  project's line, one line per project on the day. Alt+J does the same.
- States and Waiting for: a double click on a note's bullet makes it a to do
  (#400), as Alt+T does. One click still focuses on the line, after a short
  wait for the second click.
- Dates and reminders: Tab on an offered date reads it as Enter does (#396).
  on fri or starts fri is a start day, until fri a hold, and a date with no
  word in front is Due. The note says Starts, Until or Due to match.
- Dates and reminders: one reader for what you type (#396). The outline, the
  box at the top and the Tab date menu read the same words the same way. A
  date with no word in front is Due, as with by; on or starts makes it a start
  day. eow and end of week are both Friday, weekend is Saturday, and tonight
  and in two weeks work everywhere. 3/4 at the end of a line stays a number.
  Every date read can be taken back with Keep the words. @phone and #project
  typed on a task in the outline become links, as in the box.

## 1.167.9 - 2026-11-16

- The line menu and toolbar: on a line so long it wraps, the tools sit level
  with its first row, not halfway down the paragraph (#395).

## 1.167.8 - 2026-11-16

- The line menu and toolbar: the tools on the line you write end in ＋
  Insert, not a second ⋯ (#395). It shows Tag, Media, the notepad and Side
  panel. The ⋯ after it is the line menu, as on every other line.

## 1.167.7 - 2026-11-15

- Sidebar: Horizons has a new icon, a sun rising over the horizon, which
  reads clearly at its small size (#395). Areas use it too.

## 1.167.6 - 2026-11-15

- Timer: the Timer has moved to the bottom right corner of the screen, so
  you can see it on every page (#399). On a phone it is still in the menu.

## 1.167.5 - 2026-11-15

- The top bar: the capture line says "Capture… (Enter adds to today)",
  what it is for and what Enter does, in place of an example task (#395).
  Under a day page, "+ Click here to capture a new thought…" says the same.

## 1.167.4 - 2026-11-15

- The top bar: installed as an app on Windows, the window's own buttons no
  longer cover the bar (#398). The bar keeps clear of them and its empty
  space drags the window; where there is no bar, the page starts below them.

## 1.167.3 - 2026-11-15

- Settings: the glide to a part eases out as clearly as it eases in, and
  takes a little longer, so the page slows into place before the part lights
  up (#397).

## 1.167.2 - 2026-11-15

- Journal: with the sidebar folded on a computer there is still no capture
  line at the top (#395). Only the way back to the sidebar shows, top left.
  N brings the line, as before.

## 1.167.1 - 2026-11-15

- Settings: the list at the top glides the page to a part, eased in and
  out, and lights the part up only once the page has stopped (#397). Before,
  the light could come on before the page had moved, and was gone by the
  time it got there. Calendars in Settings is now the same setup the date
  box's Calendar settings opens: meeting reminders, your calendars and + Add
  calendar, in any area.

## 1.167.0 - 2026-11-15

- Settings: all you set up is in one place, at the very bottom of the
  sidebar (#397). A list at the top leads to each part: Vault & sync, You,
  Styles, Sidebar, Writing, Preferences, Area, Calendars, Book, Help,
  GroupToDo, Integrations and Advanced. The page glides there, and once there
  the part lights up a moment. Integrations and Advanced are shown, not hidden one
  level down. Vault & sync is a part of the page now, not a dialog beside
  it; the sync line just above Settings and the area menu open it there.
  Routines, checklists and templates are things you use, so they have a
  place of their own: Routines, in the sidebar.

## 1.166.0 - 2026-11-14

- Journal: on a computer the page has no top bar, so a line is the one way
  in (#395). Nothing goes away: the areas and what is on now stand in the
  day's heading, Search sits at the top of the sidebar, and Help is in
  View. N brings the bar back to capture, and it stays while the sidebar is
  hidden. Other screens and phones keep the bar.

## 1.165.0 - 2026-11-14

- The line menu and toolbar: on a computer the tools sit at the end of the
  line you write (#395). Type, indent and move are on show; ⋯ there opens
  Tag, Media, the notepad and Side panel. The words wrap before the tools.
  A phone keeps the bar at the foot, over the keyboard. In the Journal, a
  line's own ⋯ shows when you point at it or tab to it.

## 1.164.0 - 2026-11-14

- Journal: the day reads like paper, with tools only where you need them
  (#395). The day is the title, with ‹ › and Back to
  today beside it. Due Today & Late, Next 7 Days, This week and Trackers
  are quiet links that open in place with ▸, and a list with nothing in it
  is not shown. This week shows the week page and its days without leaving
  the day. Focus, History and Track this day sit in one View menu. No card
  around a day page; a hairline between areas side by side.

## 1.163.2 - 2026-11-14

- Sidebar: your GTD lists come first (#395). Journal, Next, Waiting for,
  Projects, People and Organisations sit on top; Trackers, Horizons and
  Pages below the line; Settings at the foot. An area with its own
  8/sidebar.md keeps its order.

## 1.163.1 - 2026-11-14

- Keys on a line: ⤢ on a note box keeps the line as the notepad's header
  (#392). The big box holds only the note, so the line is no longer its
  first line.

## 1.163.0 - 2026-11-14

- Keys on a line: Shift+Enter opens a note box right under the line, not a
  dialog (#392). Write in it as in Notepad: Enter makes a new line and
  spaces stay as typed, with no ``` to write. Esc, Shift+Enter or a click
  away saves it, and the box stays under the line. The line must have
  words first. Lines already under the line go into the box. ⤢ in its
  corner makes it big, with find and replace. Notepad on the phone's bar
  does the same.

## 1.162.9 - 2026-11-14

- Phone and PC: the folder question reads "Reconnect folder 1 of 2: Work"
  and asks "Reconnect to" the folder by name (#346). Allow access is on the
  right, Not now on the left, in the panel and the dialog alike.

## 1.162.8 - 2026-11-14

- Phone and PC: asking for a folder again is down to two lines (#346). The
  title says "Folder 1 of 2: Work", then one line says the browser asks once
  per folder and your pages are safe. Not now says it uses browser storage.

## 1.162.7 - 2026-11-14

- Phone and PC: asking for an area's folder again is shorter, and says
  1 of 2, then 2 of 2, when more than one area waits (#346). The browser
  asks for one folder per click, so each area asks on its own. The panel
  and the dialog now say the same thing.

## 1.162.6 - 2026-11-14

- Phone and PC: after Allow access, the folder's pages take over when you
  press Enter at the end of a line (#181). They waited until you left the
  line, so capturing line after line kept the folder out. The page you
  write in comes along as it is, with the caret on the new line, and is
  merged with its file when saved.

## 1.162.5 - 2026-11-14

- Vault and sync: Save log (#181) now starts with what holds today's page
  back. For each area: when today's page was on screen and from where
  (the folder or the browser copy), when Allow access was tapped, what the
  switch to the folder waited for (a line being typed, saves, the merge),
  and when the folder was listed and read, each with its time. Then the
  slowest folders to list, a file read on its own against 16 at a time,
  and how many files were unchanged since the last read. Every step
  follows, as before.

## 1.162.4 - 2026-11-14

- Vault and sync: after Allow access on a phone, today's page from the
  folder shows within seconds (#181). The copy from browser storage gave
  way only once the whole folder was listed, half a minute or more, and a
  new day could not start until then. Now the folder takes over as soon as
  today's page is in; the rest is listed and read behind it.

## 1.162.3 - 2026-11-14

- Vault and sync: today's page shows in seconds on a big folder (#181).
  It is opened by its name before the folder is listed, and you can write
  in it at once. Yesterday's page follows, for what was written before
  midnight. Only then is the rest of the folder listed and read, as before.
  A page made in those first seconds is saved once the folder is listed.

## 1.162.2 - 2026-11-14

- Journal: a phone opens on the Journal, as a wider screen does, not on
  Next. A phone is mostly for capture; Next is one tap away.

## 1.162.1 - 2026-11-14

- Keys on a line: the test for brackets that come in pairs (#268) puts the
  caret in the line first, as typing does. It failed every time before,
  though brackets worked.

## 1.162.0 - 2026-11-14

- Keys on a line: a phone has no Shift key, so the bar at the foot of the
  screen while you write now has Notepad (#392). It opens the notepad at
  the caret, as Shift+Enter does.

## 1.161.1 - 2026-11-14

- Keys on a line: after lines are picked by dragging the mouse, the next
  click is no longer lost when the button was let go outside the window
  (#392). The click on a dialog's button, such as the notepad's Replace
  all, did nothing.

## 1.161.0 - 2026-11-14

- People › List: contacts to and from the phone, as vCard (.vcf) files
  (#383). On a person's page, ⋯ › Share contact hands them to the phone's
  share sheet, which offers Add contact, or saves the file. Export people
  saves everyone in the area as one file. Import contacts reads a .vcf and
  shows each person as New, Changed or Same; nothing is written before
  Import. Chrome on Android can also pick straight from the phone's
  contacts. Name, phone, email, organisation and birthday map to phone::,
  email::, org:: and birthday::.

## 1.160.0 - 2026-11-14

- Keys on a line: Shift+Enter opens the notepad (#392). It shows the line
  and the lines under it in a fixed-width box, with the caret's line and
  column, and Find and Replace. A sketch drawn there keeps its lines and
  spaces; the file keeps it in a code fence. Done or Ctrl+Enter saves.
  Shift+Enter no longer adds a line under the line; Enter after ``` still
  does.

## 1.159.0 - 2026-11-14

- Weekly review › Steps: a #meeting on a coming day page that links an
  active project, on its own line or a line above it, keeps the project
  off Stuck active projects (#385). Cancelled meetings and meetings that
  only name people do not count. Once the day has passed with no new to do
  or waiting for, the project is stuck again with "Meeting held - process
  the notes".

## 1.158.1 - 2026-11-14

- The line menu and toolbar: a line refiled from a day page no longer
  links to the page it lands on (#384). That link becomes a link back to
  the day it was written on, and the Refiled: note left on the day leaves
  it out. Other links stay.

## 1.158.0 - 2026-11-14

- The line menu and toolbar: Delete asset deletes a file the line links to
  in assets/ (#391). It warns first that every link to the file stops
  working and says how many other lines link to it. The link on the line
  goes with the file.

## 1.157.0 - 2026-11-14

- A page: files dropped on "+ Click here to write a new line" (or + New
  line) are kept in assets/, and each gets a new line with its link, as a
  drop on a line does (#390).

## 1.156.1 - 2026-11-14

- Vault and sync: loose pages straight in the pages folder no longer hold up
  the start (#181). They come in by name first and are read after the day,
  the week and your projects, like notes. On a phone with 650 of them this
  took two minutes off opening the folder.

## 1.156.0 - 2026-11-14

- Vault and sync: a slow start can be traced (#181). Each step of opening
  an area is logged with its time: listing the folder, today's page, the
  week and active work, the other files, the pages made from them and each
  draw. Vault & sync, More, Check the folder now has Save log, which saves
  those steps, and how long each file took, to your downloads. The steps
  also show in the browser console as they happen.

## 1.155.14 - 2026-11-14

- Vault and sync: a new day written while the folder is still being read
  is no longer lost when the folder comes in (#232). The folder had no page
  for the day yet, so what was written in this browser's copy was set aside
  until the whole folder was in. Today was made again, empty, over it, and
  every line was gone. Now the day written in the copy is taken in at once.

## 1.155.13 - 2026-11-14

- Vault and sync: lines typed while the folder is still being read are no
  longer lost when it comes in (#232). Until then you write in the copy kept
  in this browser. The folder took over while you were still typing, and
  only the page under the cursor was kept: a line written after that on
  another day or page went nowhere. Now the folder waits until you stop
  typing, then takes in everything written meanwhile.

## 1.155.12 - 2026-11-13

- Vault and sync: today's page opens much sooner in a big folder (#181).
  The first read no longer takes in notes, mail and reviews. They are there
  by file name and read behind the day, with the done and cancelled
  projects. Where the folder has been read in full on this device before,
  the day folders and the folders of done and cancelled projects, notes,
  mail and reviews are listed only after today is drawn. Today's page is
  opened by its name.

## 1.155.11 - 2026-11-13

- A page: ticking a task done no longer jumps the page up when it has
  pictures on it. A picture keeps its size while the page is drawn again,
  so the page stays where it was (#382).

## 1.155.10 - 2026-11-13

- Journal: the button by the date box while its calendar is open says
  Calendar settings, which is what it opens: your calendars, meeting
  reminders and how to add one. It said Import calendar (#386).

## 1.155.9 - 2026-11-13

- Weekly review › Actions: the key number on each answer no longer covers
  its name. The same goes for Weekly review › Projects (#380).

## 1.155.8 - 2026-11-13

- Phone and PC: on a phone the cursor stays in sight as you type. When a
  long line wraps onto a new row, the page moves up just enough. Before,
  the cursor went under the keyboard or the line toolbar (#389).

## 1.155.7 - 2026-11-13

- Phone and PC: on a phone the list of suggestions as you type shows two
  at most, so it covers less of the page. Type on to narrow it (#388).

## 1.155.6 - 2026-11-13

- Areas and sharing: with more than one area on, GroupToDo opens on your
  day page at once. The other areas come in behind it and join the screen
  when they are read. Before, the day waited for every area (#387).

## 1.155.5 - 2026-11-13

- Vault and sync: a line you type on the day page while GroupToDo still
  reads the folder is kept. Before, it could be lost when the folder took
  over from the copy kept in the browser (#232).

## 1.155.4 - 2026-11-12

- Weekly review › Clarify: an icon in front of each link in the line says
  what it is, a person, project, page and more, where you read it. The grey
  chips under the line that said it again are gone (#379).

## 1.155.3 - 2026-11-12

- Keys on a line: paste a sketch right after ``` on a line and it stays
  under that line, line for line, in the fixed-width font. Before, each of its
  lines became a bullet. Enter after ``` goes on inside it too (#374).

## 1.155.2 - 2026-11-12

- Journal: on a computer, Enter on a line at the bottom moves the page just
  enough to keep the new line in sight. Before, it was left under the line
  toolbar (#172).

## 1.155.1 - 2026-11-12

- Hold and until: a task for a birthday is no longer cancelled once the
  birthday has passed. Only an until:: date cancels a task. The Past birthday
  tasks setting is gone (#381).

## 1.155.0 - 2026-11-12

- Next › List: Focus, once one context is picked. Only its first next action
  is shown, in the list's own order, and nothing else. Done (Enter) ticks it
  and brings the next one. Skip (→) leaves it as it is. When none are left,
  you can go through the skipped ones again. Esc leaves (#360).

## 1.154.1 - 2026-11-12

- Keys on a line: write ``` on a line, then go on with Shift+Enter, and the
  lines under it are drawn in the fixed-width font, in the Journal too.
  Before, only a fence that began under the line counted (#374).

## 1.154.0 - 2026-11-12

- Weekly review › Clarify: the card says plainly what the line is already.
  Every link and #tag has its kind, a responsibility, note or plain page
  too. A line that is only links or tags says it is on file already. A
  person, organisation or project written without a link is shown with Link
  it, which links it to the page you have, in any case (#379).

## 1.153.2 - 2026-11-12

- Weekly review › Projects: a card that got every question answered after it
  was dealt, on its page for example, is passed by. It no longer waits with
  only Next card on it (#378).

## 1.153.1 - 2026-11-12

- Weekly review › Projects: None, Just me and No deadline are written on the
  project (org:: none, with:: none, deadline:: none), as Nothing comes first
  already was. Before, they were kept for the week only, so every project
  without a deadline or a team was asked again each week. Adding someone
  later takes the place of none (#377).

## 1.153.0 - 2026-11-12

- Weekly review › Clarify: the line's day page sits on the right, the line
  marked in the middle and the rest quiet, as in Focus. Scroll it to see
  what came before and after. It follows each new line. Close puts it away;
  Show the day page beside it brings it back (#376).

## 1.152.1 - 2026-11-12

- Weekly review › Clarify: a markdown table reads as a table, on the card
  and in the lines under it, not as raw | rows (#375).

## 1.152.0 - 2026-11-12

- Keys on a line: a sketch drawn in characters, pasted under a line after
  Shift+Enter, keeps its lines and spaces in a fixed-width font. The file
  holds it between ``` lines, so it reads the same in any editor (#374).

## 1.151.1 - 2026-11-12

- Waiting for › List: a task's panel has Paste a reply beside Ask for an
  update, so their answer comes back where you asked (#370).

## 1.151.0 - 2026-11-12

- Waiting for › List: Paste a reply now takes a reply with no reference in
  it. You say who it is from, then pick what it answers from their
  waiting-fors, your questions to them and their projects. Search everything
  finds any other open task. Every step has Back (#373).

## 1.150.0 - 2026-11-12

- Waiting for › List: one task per row, with how long it has waited. Paste
  a reply and Export sit by the title. One choice shows All, Overdue, Not
  asked yet or a stage such as Ordered, each with its count. Each person has
  a heading with how many, and tasks with nobody named are under Unassigned
  (#372).
- Ask for an update: the note reads as the message. Who it goes to is under
  the title, with Edit. The language is a choice beside it. The subject has
  its own field. The tracking IDs are kept out of the message and added when
  it goes. Change the message and you can tick Update the task text with my
  edits. Copy text, Send in Teams and Open in Email are the three ways to
  send it (#372).

## 1.149.3 - 2026-11-12

- Projects › List: one list, one project per row, on a wide screen too.
  It no longer flows into columns side by side (#371).

## 1.149.2 - 2026-11-12

- Waiting for › List: a reply on a task says who wrote it and when, for
  example `Ariol · Today 14:05`, instead of reading like your own note. The
  person chip on a waiting task now offers Paste a reply too (#370).

## 1.149.1 - 2026-11-12

- States and Waiting for: Alt+1 on a line you are editing turns its words
  into the project link once. A name with a sign a file name cannot hold,
  such as `Plan: shed`, no longer stays in front of its own link (#369).

## 1.149.0 - 2026-11-12

- States and Waiting for: when a line becomes a project, by Alt+1, the
  line menu or Clarify, each step shows From your notes. That is the
  lines it is written under, the line, and the lines under it, so the
  meeting notes are not hidden behind the dialog. The line's own words
  are still the first name offered.

## 1.148.0 - 2026-11-12

- Weekly review › Clarify: under the line, chips say what it already
  names, such as Person: Kari or Project: Kitchen. Mark words… turns words
  on the line into a person, organisation, context or project link where
  they stand. Select the words first, or type them. The line stays on the
  table for its answer.

## 1.147.0 - 2026-11-12

- Weekly review › Clarify: a line with lines under it, such as meeting
  notes, offers Leave it and the lines under it as notes. One click
  answers them all. Lines one level further down are still asked about
  one by one, and Undo that takes it back.

## 1.146.1 - 2026-11-12

- Weekly review › Clarify: above the line it says what your last answer
  did, such as Last: “Order tiles” → To do, with Undo that. Undo that, or
  Backspace, takes answers back one at a time, not only the last one, so
  a line clarified wrongly a few lines ago can be fixed.

## 1.146.0 - 2026-11-12

- Vault and sync: copying pages into a folder shows a bar, how many are
  done, and how many the folder already had and kept. At the end it says
  how many projects and tasks are there, with Save log. If the folder
  stops answering, a box says so: your work is in this browser for now
  and nothing is lost. A log of what happened is saved to your downloads
  by itself, and Try the folder again tries at once.

## 1.145.2 - 2026-11-12

- Waiting for › List: Ask for an update has one main button, Write the
  message, beside Cancel. Make the sheet is gone: the mail has a reply link
  on each line. Let AI write the questions, Send as and Name the projects
  fold under More. Paste a reply and Import a file sit apart, under Got an
  answer?. The note has Back, which returns to the lines still ticked.

## 1.145.1 - 2026-11-12

- Waiting for › List: a task or a Waiting for indented under a line that
  links a project now belongs to that project. This works for a link
  written as [[Project]] and on any page, not only day pages. The project
  counts the line, and Ask for an update lists the lines under their
  project instead of the page they are on.

## 1.145.0 - 2026-11-12

- Journal: the Feedback review names each outcome by what you want. A
  to-do offers Done, Keep it, Someday/Maybe and Cancelled. Something you
  wait for offers Keep waiting and Take it back, which makes it your own
  to-do again. The button under the edit repeats your choice, such as
  Keep waiting and next.

## 1.144.0 - 2026-11-11

- Projects › Hours: Clients now shows Not yet billed, one row per client
  with the time and priced done tasks you have not billed. Bill lists them
  up to a day, priced at rate:: on the project or organisation. Mark
  billed and copy pastes the lines into your invoice program, and
  remembers what was billed, so nothing is billed twice or forgotten. The
  payment becomes a Waiting for, shown under Waiting for payment until
  you tick it.

## 1.143.3 - 2026-11-11

- Phone and PC: in Vault & sync, Phone sync is now Use on phone. It says
  what really happens. Create file… makes one file with your lists. Save
  it in OneDrive, Dropbox or a folder the phone also sees, then import it
  on the phone with Import files. Once made, the row shows the file's name
  and Sync now.

## 1.143.2 - 2026-11-11

- Getting started: selecting text in a dialog no longer closes it when
  you let go outside the dialog. Only a click on the dim area around it
  closes it, so typed text is not lost.

## 1.143.1 - 2026-11-11

- Areas and sharing: the app now says why a server folder helps. Run
  serve.py on a PC that is always on. Other phones and PCs then open
  GroupToDo at that PC's network address and use the same area, with
  nothing to set up on each one. It no longer says a phone can't open
  folders. Chrome and Edge on a phone can, but only its own folders.

## 1.143.0 - 2026-11-11

- Areas and sharing: serve.py can now hold one folder for each area. Add or
  remove them at the bottom of "Manage areas". Press "Use server folder" to
  put an area in a free one. If serve.py has no folder yet, it asks for one
  when it starts and tells you why. Type x to stop it asking. Each time it
  starts, the app lists the folders, the area in each, and what else
  serve.py can do.

## 1.142.2 - 2026-11-11

- Areas and sharing: serve.py no longer picks a folder by itself, on a PC
  or a phone. It only uses a folder you pick in the app, or one you name
  with --vault when you start it.

## 1.142.1 - 2026-11-11

- Areas and sharing: when you open GroupToDo from serve.py at a new
  address, no area goes into the server folder until you say so. "I have
  used GroupToDo before" now shows "Use server folder" next to "Choose a
  folder", and skips the guide for new users. On a PC, serve.py no longer
  uses the old OrgMode folder by itself.

## 1.142.0 - 2026-11-11

- Areas and sharing: when the app runs from serve.py, the bottom of "Manage
  areas" shows the folder serve.py uses. "Choose folder" or "Change folder"
  lets you pick it on this PC, and serve.py keeps your pick for next time.
  "Remove" forgets it. Each area has "Use server folder" to move it there.

## 1.141.2 - 2026-11-11

- Ways to run GroupToDo: serve.py's address is a name now,
  http://grouptodo.localhost:8777. Your browser keeps areas per address, so
  the first time there you choose your folders again. 127.0.0.1:8777 still
  works.

## 1.141.1 - 2026-11-11

- Ways to run GroupToDo: serve.py's start box says Server folder, not Vault.
  It is one folder, not your areas. The line below says how to put an area
  in it: Vault & sync › Advanced › Sync server.

## 1.141.0 - 2026-11-11

- Ways to run GroupToDo: serve.py starts with a box that says where to go
  and where the log is. Request lines go to grouptodo.log in Downloads,
  which keeps 500 lines. Errors still show in the window. A calendar link
  shows only its first 15 and last 5 characters, since it works like a
  password.

## 1.140.4 - 2026-11-11

- Waiting for › List: the Send an update note also ends with the lines, not
  Thanks and your name. An ending you write under Personalize text still
  goes in.

## 1.140.3 - 2026-11-11

- Waiting for › List: the Ask for an update note ends with the lines, not
  Thanks and your name, since your mail adds your signature. An ending you
  write under Personalize text still goes in.

## 1.140.2 - 2026-11-11

- Waiting for › List: when you last asked and what they last said goes in
  the ask only when you tick it, so a wrong date does not go out by itself.
  Norwegian says ikke svart ennå.

## 1.140.1 - 2026-11-11

- Waiting for › List: on a PC, Send in Teams opens the Teams app instead of
  a browser tab, so it finds people outside your company too. The message is
  ready in the chat, and on the clipboard too: if Teams drops it, press
  Ctrl+V. A phone keeps the web link. An address written as mailto://...
  works as a plain address.

## 1.140.0 - 2026-11-11

- Waiting for › List: a task's panel has Ask for an update beside Send an
  update when the line names someone. Both dialogs say Write the message,
  since it goes by email or Teams, and the Ask dialog has one scroll bar.

## 1.139.1 - 2026-11-11

- Waiting for › List: a Teams message about one task has no number in front
  of it, and in Norwegian the line under it starts with Angående:.

## 1.139.0 - 2026-11-11

- Waiting for › List: Send in Teams works as a chat. The message has no mail
  links; each task ends with its reference, and they reply in the chat. Select
  your message and their reply, copy them, and use Paste a reply: your own
  lines are left out and each answer goes to its task, with no questions. When
  the reply goes back and forth, Paste a reply lists the lines, ticked, and
  what follows your own name starts unticked.

## 1.138.1 - 2026-11-11

- Waiting for › List: in the mail from Ask for an update and Send an update,
  a task's title is plain text again. The Answer, Mark as done or Ask about
  this link below it is the one way to reply, so the title no longer opens the
  same reply a second time.

## 1.138.0 - 2026-11-10

- Horizons: drag a responsibility onto another area to move it there. The
  move asks first and offers the projects under that responsibility, ticked,
  so they come along unless you untick them. Moving a responsibility page with
  Alt+S offers them the same way. (#349)

## 1.137.0 - 2026-11-10

- Keys on a line: lines read Obsidian's formatting: **bold** and __bold__,
  *italics* and _italics_, ==highlight== and ~~strike~~. The marks * _ ` " and
  ' come in pairs in front of a word, as brackets do; == and ~~ pair from the
  second mark. Picked words get the marks around them. Ctrl+B, Ctrl+I and
  Ctrl+Shift+H bold, italicise and highlight, and take it off again. Undo
  takes back just the pair. The verb check and plain text look past the
  marks. (#348)

## 1.136.1 - 2026-11-10

- Waiting for › List: Ask for an update fills in their address for Send in
  Teams and the email from `email::` wherever you wrote it: their page with the
  name in another case, a context of their name, or their page in another
  open area. It no longer asks for an address you already have. (#123)

## 1.136.0 - 2026-11-10

- Waiting for › List: the first time you turn a task to waiting, a short tip
  shows how to write it: `[[p/Person]]: Trenger dere et møte med oss om
  dette?`. The link files it under that person, and Ask for an update sends
  only the question. The tip shows once; it is also under More in this help
  topic. The name at the start of a waiting task is now taken out of the ask,
  as one at the end already was, also when the question names other people.
  (#347)

## 1.135.5 - 2026-11-10

- Waiting for › List: the mail that asks for an update now looks clickable only
  where it is. Each line's title is a link, and its main action is a solid
  button, Answer or Mark as done. The Question and Waiting for labels are gone;
  a quiet About: line names the project instead. (#159)

## 1.135.4 - 2026-11-10

- Phone and PC: after a reload, Allow access on the open area now asks for
  the next area's folder too. Before, the other area quietly stayed on
  browser storage, so its day pages differed from the PC's.

## 1.135.3 - 2026-11-10

- Waiting for › List: Let AI write it shows the AI the exact shape of the
  answer, each item starting with its number. If the AI still leaves the
  numbers out, the answers go on the lines in order. An edited prompt keeps
  your own words; choose The standard one to get the new one. (#344)

## 1.135.2 - 2026-11-09

- Waiting for › List: Let AI write it no longer garbles the prompt. A name
  is hidden only as a whole word, and a one-word name only with its capital,
  so a person called Per leaves "per day" alone. The answer shows the names
  again as soon as you paste it, and Who is who under the prompt says which
  token is which name. (#345)

## 1.135.1 - 2026-11-09

- Waiting for › List: Let AI write the questions opens again in a vault
  where three or more people share a first name. Before, the dialog closed
  and nothing opened. Should it ever fail to open, it now says why and
  returns to Ask for an update. (#345)

## 1.135.0 - 2026-11-09

- Waiting for › List: Let AI write it hides names before the prompt leaves.
  People, organisations, email addresses and phone numbers go as [P1], [O1],
  [E1] and [T1], and the answer gets them back before anything is saved. An
  answer with a token the prompt did not use is not saved. The prompt can be
  edited before you copy it, Hidden names in 8/ holds other names to hide,
  and words that look like names are offered to add. Hide names can be
  turned off. What the work is about still goes along. (#345)

## 1.134.1 - 2026-11-09

- Waiting for › List: Let AI write it now sends the project page with the
  prompt, once for every line on it, with the lines asked about marked, so
  the AI knows what the question is really about. Ids, dates added and
  other bookkeeping are left out, and a very long page is cut. (#344)

## 1.134.0 - 2026-11-09

- Waiting for › List: Ask for an update reads right to somebody who has
  not seen your notes. A task can carry the question to ask (ask::), a
  short summary that goes instead of the lines under it (brief::) and why
  it matters (why::). Write them once, in Who are you waiting for or with
  Add the question in the ask, and every reminder after says the same.
  Each line also says when you last asked and what they last said. Let AI
  write it copies a prompt with your notes to your own AI, for one task or
  the whole ask, and its answer fills the question and summary and leaves
  out lines that are the same topic. (#344)

## 1.133.1 - 2026-11-09

- Chores: on a phone a chore's words get the width and wrap, and its chips
  go on a line under them. The bar shows how far round it is, without a bare
  percentage. Grid, Board and Sort get a row of their own, each room is a
  full-width row, and Group by is labelled. (#343)

## 1.133.0 - 2026-11-09

- Vault and sync: Check the folder shows how long the last read of the
  folder took - the listing, the reading of the files, opening and reading
  the text apart, and the five slowest files - so a slow read on a phone can
  be traced to what takes the time.

## 1.132.2 - 2026-11-09

- Phone and PC: back in the app, today and the page that is open are read
  again from the folder. A change made on the PC and brought over by a sync
  app such as Syncthing shows at once, without opening the whole folder
  again. A page with unsaved work here is merged when it is saved (#341).

## 1.132.1 - 2026-11-09

- Vault and sync: after Allow on a phone, only pages that really changed are
  saved. A page kept in this browser waits until the folder has read its
  file, and is let go of when the folder has it. A file that already says
  the same is not written again, so a sync app such as Syncthing has nothing
  to carry. A save that stops half way goes on with what is left (#340).

## 1.132.0 - 2026-11-09

- Vault and sync: the line at the bottom of the sidebar says when it is safe
  to close: All saved to disk and the time, 1 line being typed - not saved
  yet, Saving 2 of 3 files..., or NOT on disk with how many files wait in
  this browser. Ctrl+S writes the line you are in and saves every open area
  now, and closing the tab warns for a line still being typed (#337).

## 1.131.3 - 2026-11-09

- Links and aliases: a link whose text is the page's own name is saved
  without it, so `[[p/Jane Doe][Jane Doe]]` becomes `[[p/Jane Doe]]`. A
  link that reads an alias, such as JS, keeps it (#338).

## 1.131.2 - 2026-11-09

- Dates and reminders: a task due days ago says only how late it is, such
  as `6 d late`. Point at the pill or click it to see the date. Under Due
  today & late a task no longer shows how many days old it is (#336).

## 1.131.1 - 2026-11-09

- Projects › List: under Projects in the sidebar, each responsibility wears
  its area's capital letter on the area's colour (#330).

## 1.131.0 - 2026-11-09

- Links and aliases: select words, then Tag › Person, Organisation or Context (#335).
  Making a page of the words comes first. Under it are the names they likely
  mean: by alias, by the start of a word, or spelled a little differently.
  The pick links the words where they stand, so "JT" reads JT and goes to Jonas.

## 1.130.0 - 2026-11-09

- Hold and until: On hold is in the state menu, next to Waiting for (#334).
  Right-click or long-press a task's state, or use its ⋯, and pick On hold.
  It asks for the day it comes back, or No date.
  A task type's stage can count as on hold too: write "Paused (on hold)".

## 1.129.1 - 2026-11-09

- Links and aliases: a project name inside a Windows path stays part of the path (#333).
  "C:\...\Nordic Lights\Meetings\..." no longer turns the folder into a link
  to the project, quoted or not.

## 1.129.0 - 2026-11-09

- A page: a PDF in a line can be read where it is (#331). The caret beside
  its paperclip shows it under the line, and folds it away again; this
  device remembers which. Written ![name](file.pdf), as Obsidian does, it
  shows from the start. Full size opens it over the page, Download saves
  it. A browser that cannot show a PDF in a page offers a new tab instead.
  Another file written with ! is now a paperclip link, not a broken picture.

## 1.128.0 - 2026-11-09

- Links and aliases: a file path in quotes, as Explorer's Copy as path gives
  it, is a link. It shows only the file name; hover for the whole path, and
  edit the line to change it. Click it to open the file (#333).

## 1.127.1 - 2026-11-09

- Journal: Hide done is now one switch for every day page, at the top
  beside the date. It shows on every day, so it is always in the same place,
  and it hides done lines in every area at once (#332).

## 1.127.0 - 2026-11-09

- Journal: a day page has a Hide done switch, in each area's column and when
  the day is opened as a page. Done and cancelled lines go from view; the day
  page keeps every line as written. The choice is kept for every day (#332).

## 1.126.0 - 2026-11-08

- Projects › List: open Projects in the sidebar to see every area, with how
  many active projects each has. Click an area to see only its projects (#330).

## 1.125.0 - 2026-11-08

- Chores: open Chores in the sidebar to see every room, with how
  many chores are due now in each. Click a room to see only its chores (#329).

## 1.124.0 - 2026-11-08

- Waiting for › List: open Waiting for in the sidebar to see everyone you
  are waiting on, with how much each owes you. Click a person to see only
  what they owe; the Person picker shows everyone again (#328).

## 1.123.2 - 2026-11-08

- Next actions: the contexts under Next in the sidebar show only those with
  actions to do. Actions with no context gather under No context (#204).

## 1.123.1 - 2026-11-08

- Calendars: in the Journal, one click on the date opens the picker, and one
  click on an arrow changes the day (#291). Import calendar shows only while
  the calendar is open, beside the date box, so nothing moves under the
  pointer and the calendar never covers it.

## 1.123.0 - 2026-11-08

- Recipes: a recipe page in k/, numbered and in metric, for as many as you
  cook for (#327). In Pages, *+ New recipe* takes a link or the recipe's
  text and makes a prompt for your AI. Paste its answer back to get the
  page, *k/42 Lasagne*, with the next number to file a print by. The AI
  turns cups, ounces and °F into grams, litres and °C. On the recipe, set
  *Cook for* and the ingredients show for that many: 400 g for 4 is 600 g
  for 6. The page keeps the amounts it was written with.

## 1.122.0 - 2026-11-08

- States and Waiting for: a day-page line that starts with a verb can become
  a to do by itself (#326). *Call Bob about the quote* is a to do once you
  leave the line, and *Keep as note* in the toast undoes it. It is off by
  default. Turn it on per area in *Your areas*, so a book area can keep it
  off. One word, a question, a heading, an event, a quote or a line you kept
  as a note stays a note.

## 1.121.0 - 2026-11-08

- Weekly review › Reflect: each Toward or Away now says which intention it
  moved (#210). With more than one intention, a pick asks which one. Each
  intention has a score, toward adds one and away takes one, and a chart
  shows every intention's score over the weeks. An entry picked in two
  weeks counts once.

## 1.120.0 - 2026-11-08

- Events and feelings: a = line now helps you name the feeling (#214). Type
  a few letters, and the box lists the Feelings Wheel words that match, from
  any ring, each with where it sits. Pick one, and it lists the closer words
  outside it: Angry, then Let down, then Betrayed. Esc keeps the word you
  have. Edit the words in Settings, under Feelings. Any list can be a word
  list for lines of its own: kind:: words, and lines:: for their mark.
  The weekly review's Reflect counts the week's feelings by core feeling,
  such as Angry 2 · Happy 1, from the word alone.

## 1.119.0 - 2026-11-08

- Chores: Print now covers the days you pick (#325). Choose This week (today
  to Sunday) or Next week (Monday to Sunday) beside Print. Your device
  remembers the choice. The sheet's heading names the days, not a week
  number. Late chores and chores due now are always on it. A chore that is
  due more than once in those days, such as a daily one, gets a line and a
  box each time. Whose turn is shown for the first time only, unless the
  chore is handed to someone.

## 1.118.3 - 2026-11-08

- What's new: the toast that welcomes a new version, or offers one, now
  says what each new thing is (#256). Before, it showed only which part of
  the app it belongs to, such as "A page".

## 1.118.2 - 2026-11-08

- A page: the Focus teleprompter now moves smoothly (#324). Typing fast no
  longer makes the slide stop and start. The light and the growth move
  together, on one soft curve, and the text around the lit paragraph stays
  still as it grows.

## 1.118.1 - 2026-11-07

- A page: in the Focus teleprompter, the text now slides to the middle
  instead of jumping (#324). The light fades from one paragraph to the next.
  The lit paragraph grows a little larger, and the ones just above and below
  it half as much. The words keep their lines as it grows, and nothing is cut
  off at the edge.
- What's new: each new thing now starts with a bold line that says what it
  is, not only which part of the app it belongs to (#256).

## 1.118.0 - 2026-11-07

- A page: on a computer, Focus is a teleprompter (#324). The line you write
  in stays in the middle of the screen, and the text moves past it. Scroll,
  and the paragraph in the middle lights up while the rest step back. On a
  phone, Focus stays as it was.

## 1.117.0 - 2026-11-07

- A page: Focus is on every page now, not only a book's chapters (#323).
  It sits beside the title, and in the Journal beside History. Focus hides
  the sidebar, the bar and everything round the page or the day. The
  paragraph you write in stays bright. Esc or Leave focus brings it all back.

## 1.116.1 - 2026-11-07

- Writing a chapter: in Focus, the paragraph you write in stays bright and
  the others step back (#244). Linked References and the way up to the book
  go too, so only the chapter is left. Esc while you write now leaves only
  the line, not Focus.

## 1.116.0 - 2026-11-07

- Natural planning: a new step, What comes first, says which next action
  waits for another (#275). The actions are dealt one at a time onto the
  card, the others round it. Press the one that can't start until it is
  done, or 6 if nothing waits; Backspace undoes. Finish writes it under the
  action that waits for it, so Next shows only what can start.

## 1.115.3 - 2026-11-07

- A page: Linked References has its own Hide done switch (#321). Each page
  remembers its switches in hide_done::, so it opens the way you left it.
  Other pages keep their own choice.

## 1.115.2 - 2026-11-07

- A page: a project's tasks written on day pages show once, in Linked
  References, instead of twice (#322). From the day pages is gone. Tick a
  task there to mark it done; the tick does not open the day page.

## 1.115.1 - 2026-11-07

- A page: Hide done hides only the page's own done lines again (#321). Done
  tasks written on day pages and done lines in Linked References stay, as
  they were written. The count is this page's only.

## 1.115.0 - 2026-11-07

- Natural planning: Rules we play by now helps when the mind goes blank
  (#277). A card shows one prompt at a time, such as "What will we never do
  to get it done?". Draw another, or press Space in an empty box. Once there
  is a Why or Must achieve, Ask AI for 3 rules copies a prompt for your AI.
  Paste its answer back, and its rules are offered to pick: click one to
  keep it. Hide prompts hides the cards here and in Brainstorm.

## 1.114.2 - 2026-11-07

- A page: Hide done is now a switch you turn on and off (#321). It also
  hides done tasks from the day pages and done lines in Linked References,
  and its count takes them all in.

## 1.114.1 - 2026-11-07

- A page: a click on a picture opens it full size over the page, not in a
  new tab without a word (#320). ✕, Esc or a click on the picture closes it.
  Open in new tab is below it, for zooming or saving.

## 1.114.0 - 2026-11-07

- A page: Hide done above the lines shows only what is left (#321). Done
  and cancelled lines go, with the steps under them; the chip counts them.
  The choice stays on this device, so every page opens that way until you
  turn it off. It shows only on a page with something done.

## 1.113.6 - 2026-11-07

- A page: a click on a picture in a line opens the picture full size (#320).
  It used to open the line for editing instead. A click beside the picture,
  on the same line, still opens the line to write.

## 1.113.5 - 2026-11-07

- Next › List: a wide screen reads like the phone (#315). One column, each
  context with its actions under it, never split in two. A row is a round
  tick, the words, and one quiet line with the project and Due. The text
  filter stays in sight; Filter opens the states, contexts and order.

## 1.113.4 - 2026-11-07

- Repeat and routines: a repeat ticked Done, then Doing, then Done again gets
  one next occurrence, not one per tick (#313). When the next one is already
  on its day, Again? does not ask again and says "Next one is already on
  <date>". Ticking in Chores no longer adds a second one either.

## 1.113.3 - 2026-11-07

- A task's panel says words, not how the file stores them (#317). The top
  names the page or the journal day, not its file. The title reads like the
  Journal line, names and @context as words, until you click to edit it.
  Tags show the name without p/. The states read To do, Doing, Waiting, On
  hold and Done, repeats read Never, Daily, Weekly, and the dates are Starts
  and Due. An empty time field says Time instead of a time that looked set.

## 1.113.2 - 2026-11-07

- Weekly review › Steps: the way back to Projects is a quiet link above the
  title, so the switch holds only the review's own steps and "Projects" no
  longer shows twice side by side (#318). Contexts leads back to Next the
  same way.

## 1.113.1 - 2026-11-07

- Settings: in Paper, blue text such as "Open the day page", "Skip this
  line" and the pressed tab is a little darker, so it is easy to read on the
  page and on light blue (#319).

## 1.113.0 - 2026-11-07

- Next › List: actions are grouped by context, one header each with its
  count, the group with the most urgent action first (#315). Click a header
  to see only that context. A row says its context once, in its own words,
  as you typed it; the Journal shows the words only and never groups, not
  even on a phone. Typing a plain word in the capture box or on a line now
  offers the contexts it could be, beside people, organisations, projects
  and dates, and a pick becomes a link.

## 1.112.2 - 2026-11-07

- The top bar: only @ makes a context. A plain word is never read as one,
  so "Buy milk for the office" stays exactly that, instead of turning into
  @office and "Buy milk for the" (#315). The words always stay as you typed
  them, @context where you wrote it, and the context also leads the line as
  a chip in the Journal, Next and Search alike.

## 1.112.1 - 2026-11-07

- Search: each hit says where it is in words, such as Journal · Today or the
  page's title, instead of a file path (#316). The late count in the sidebar
  and the @context pill now reach AA contrast in every theme, and the Phone
  and PC help says where Send really is on a phone: the area menu.

## 1.112.0 - 2026-11-07

- Getting started: once your first task is in, a new step, Pick your next
  action, opens Next and ticks itself there (#314). Each tick is now a real
  button, so Enter and Space cross a step off. The folder step says what
  picking a folder gives. The Start writing dialog is shorter and tidier.
  The dialog reached from Vault & sync is now titled Vault & sync, and
  Working hours start at 08:00 to 16:00 on weekdays, with From and To in
  empty boxes.

## 1.111.1 - 2026-11-07

- Next: the Contexts view's two readings, lost with its sidebar entry, are
  back at the end of Next's view switch as List contexts and Sort contexts.
  Their own switch leads back to Next.

## 1.111.0 - 2026-11-06

- Next: the sidebar no longer has its own Contexts entry. Its context list
  now sits under Next, busiest first, with a None row for actions that have
  no context yet, and the Context filter in Next offers the same None
  choice (#312).

## 1.110.0 - 2026-11-06

- Waiting for › Board and Journal: the → Name pill's menu now also offers
  Take it back and Change person (#311), so handing a task to someone else
  no longer needs the task panel. Change person leads with anybody sharing
  a first or last name with who has it now, then the rest alphabetically,
  and can be filtered by typing.

## 1.109.5 - 2026-11-06

- Waiting for › Board and Journal: the → Name pill jumped straight to Ask
  for an update (#311). Clicking it now offers Open task as well, since the
  pill still sits in front of the task it names.

## 1.109.4 - 2026-11-06

- Waiting for › Board: the → Name pill on a card named who had the task but
  did nothing when clicked, opening the card underneath it instead (#311). It
  now opens Ask for an update for that person and that task.

## 1.109.3 - 2026-11-06

- The line menu and toolbar: Copy embed, Copy text, Insert tracker and Plan
  with AI were the only rows on the ⋯ menu without their own Alt+ key (#310).
  They now have one each: Alt+B, Alt+X, Alt+K and Alt+A.

## 1.109.2 - 2026-11-06

- The line menu and toolbar: Repeat, Refile and Insert tracker dropped out
  of the ⋯ menu in the cut from twenty rows to a handful (#310) without a
  new home. They are back on it, next to Due and the other actions. Open
  side panel came out again the other way: the foot toolbar already has it
  as a direct button, so the ⋯ menu does not need a second way to it.

## 1.109.1 - 2026-11-06

- The line menu and toolbar: Copy text sat behind the foot toolbar's More
  button while Copy embed sat on the line's own ⋯ menu, splitting one kind
  of action across two places (#310). Move to…, Copy text, Copy embed and
  Plan with AI all moved onto the ⋯ menu now, next to Copy embed and the
  line's own properties. The foot toolbar's More button is gone; Side panel
  takes its place directly, since the ⋯ menu now covers everything else More
  used to.

## 1.109.0 - 2026-11-06

- The line menu and toolbar: the ⋯ menu listed about twenty rows and two
  lines of instructions above and below them (#310). It now shows five:
  State, Due and Project (hidden with nothing set), then Copy embed and Open
  side panel. Everything else still has its Alt+ key, or sits behind the
  foot toolbar's Type, Tag or More button — Type gained Meeting, Tag gained
  Project, and More now holds Side panel, Move to…, Copy text, Copy embed
  and Plan with AI, with "To area" and "Refile" merged into that one
  "Move to…" entry.

## 1.108.1 - 2026-11-06

- A task's panel: a capture line that is nothing but a link to its project —
  the normal way to file a todo under one, with the real steps nested below
  it — shows the project in the side pane now (#309), not the task panel. It
  had no task of its own to show: the raw `[[1/…]]` link sat in the title
  box, task states it cannot take lined up above it, and Project pointed
  right back at
  the same link already in the title.

## 1.108.0 - 2026-11-06

- A task's panel: the icon bar that hid Dates, Repeats, Chat, Who and History
  behind tabs is gone, along with the duplicate header it sat on top of —
  there is one header now, with the close button beside the source link and
  overflow menu. Where it sits is Project, Parent and Tags only; This todo,
  Siblings and the bordered Children box are gone (the project page's own
  "where it sits" picture is the same shape now, for the same reason). The
  nested steps under a task and the children:: link picker are one Subtasks
  section, with a checklist you can tick off directly. The Title and State
  labels are gone — the box and the buttons under them already say what they
  are — and the title grows with what you type instead of starting three
  lines tall. Scheduled, Deadline, Assign and Priority share one row when
  unset, instead of a two-column grid with a gap between them. Moving a task
  to another area is now in the ⋯ menu, not a second one. The standalone GTD
  hygiene row is gone too: a missing verb is a quiet nudge on the title
  itself, and an unfiled task's Project cell doubles as the refile nudge (a
  filed task's Project chip still offers Refile, from its own menu). Cancel
  it if still open after moved into the Deadline row as Auto-cancel after,
  and Add to calendar moved inside Scheduled. Repeats and Reminder are no
  longer always-on rows — Repeats shows once Scheduled has a day, Reminder
  once it has a time. (Fixes #308)

## 1.107.0 - 2026-11-06

- A task's panel: Scheduled, Deadline, Priority and Assign now start as a
  quiet "+" pill when a task has none of them, instead of four empty
  fields — click one to fill it in. Scheduled still opens by itself for
  Waiting and Hold, since those always need a day. The Urgency readout is
  gone (urgency already shows on the board and planner); the paragraphs
  explaining Assign, Chat, Repeats and Calendar are gone too, with what
  still matters left as a tip on hover. "Make it my usual" and "Choose
  where" for the calendar moved out of the panel; Add to calendar still
  asks where to send it the first time. (Fixes #307)

## 1.106.0 - 2026-11-06

- A task's panel: Scheduled, Follow up and Hold until are now one date field,
  not three — its label and what it writes follow the state you already
  picked at the top. Putting a task on Hold with a date no longer just hides
  it: it comes back as a task by itself once that day arrives, the same as
  any other state change. (Fixes #306)

## 1.105.0 - 2026-11-06

- A task's panel: a new Hold state sits beside To do, Doing, Waiting and
  Done, so parking a task no longer needs a separate on-hold field read
  apart from the rest. Every change in the panel now saves itself the
  moment you make it — there is no more Save or Cancel to click, or to
  forget to click. Cancelling a task, turning it into a note and deleting
  it moved off the main state row into a small ⋯ menu at the top, so the
  row only ever shows the states an open task can be in. (Fixes #305)

## 1.104.0 - 2026-11-06

- Contexts › Sort: each visible area is now its own column, side by side,
  instead of one long stacked list. Dragging a context into another area's
  column moves it there, children and all; holding Alt (Option on a Mac)
  copies it instead. The always-on "Move…" link is now a quiet ⋯ button
  that opens on hover, focus or tap, and offers moving or copying into
  another area too. The permanent instructional lines are gone in favour of
  what each control already says when you reach it. Sense where I am now
  shows, as a pressed toggle, whether it is currently switching by itself
  (#304).

## 1.103.1 - 2026-11-06

- Sense where I am: merging a context (by rename, alias or look-alike) now
  renames it everywhere Sense had remembered it by name too -- "here",
  "away", work hours, a saved place, what it learned -- so the merged
  context no longer comes back on its own the next time GroupToDo senses
  where you are (#303).

## 1.103.0 - 2026-11-06

- Journal › Week: a new week page now starts from `pages/8/week.md`, if
  present, with `%title%` filled in as the week's ISO id, before the every
  week lines carried from last week and the weekly reflection line. An
  existing week page is never touched again, and with no `8/week.md` file
  a new week looks as it always has (#302).

## 1.102.3 - 2026-11-06

- Keys on a line: on an iPhone, the foot toolbar now clears the keyboard's
  own accessory bar and Safari's floating address pill while a line is being
  edited (#299). Neither shrinks the visible page the way the keyboard
  itself does, so the toolbar reserves extra room above the keyboard on an
  iPhone browser tab; an app added to the home screen has no pill to clear.

## 1.102.2 - 2026-11-06

- The line menu and toolbar: every other emoji or Unicode symbol left in the
  app as an icon -- the sidebar's nav icons, pins, the pencil and scissors on
  book and journal rows, close buttons, checkmarks, warnings, envelopes,
  fold carets, move/urgency arrows, week and day arrows, and the handful of
  one-off icons on trackers, chores, birthdays and the feedback links -- is
  now the same kind of monochrome SVG the foot toolbar and line menu already
  use (#301). Two kinds of spot were left alone: the update-reply email,
  where an inline picture is not reliable across mail clients, and a small
  set of CSS checkmarks on dense table and grid cells, where the glyph is a
  pseudo-element rather than a real node.

## 1.102.1 - 2026-11-05

- The line menu and toolbar: the line's own menu (right-click or long-press)
  used a mix of flat glyphs and colour emoji for Person, Organisation and
  Meeting. Every icon there is now the same kind of monochrome SVG the foot
  toolbar uses, and the two menus draw the same icon for the same action
  (#301).

## 1.102.0 - 2026-11-05

- The line menu and toolbar: the phone toolbar's 15 flat buttons are now 8.
  Up, Down, Outdent and Indent stay direct; Task/Zettel/Project/
  Responsibility sit behind one Type button, Context/Person/Organisation
  behind one Tag button, and Photo/Image behind one Media button (Photo
  drops out on a mouse, with nothing to take a photo with). To area and
  Copy text moved to a trailing More button. Every icon on the bar is now a
  monochrome SVG at one stroke weight, instead of mixing those with colour
  emoji for Person, Organisation, Photo and Image (#300).

## 1.101.2 - 2026-11-05

- Keys on a line: the phone toolbar's sideways scroll now actually works on
  Android; an explicit touch-action that was meant to let it swipe was
  silently disabling the scroll instead (#298).

## 1.101.1 - 2026-11-05

- Keys on a line: the phone toolbar's sideways scroll now actually swipes on
  Android, instead of holding still because the tap-focus guard mistook the
  swipe for a tap (#298).

## 1.101.0 - 2026-11-05

- Keys on a line: the phone toolbar at the foot of the screen can now add a
  context, person or organisation too, and scrolls sideways instead of
  squeezing its buttons when it has more than fit (#297).

## 1.100.2 - 2026-11-05

- Getting started: the first-run screens lead with writing a note, with
  folder and naming pushed down as optional (#296).

## 1.100.1 - 2026-11-05

- Calendars: fix an import crashing with "Cannot read properties of
  undefined" when a meeting has an attendee or organizer, such as on Proton
  Calendar (#294).

## 1.100.0 - 2026-11-05

- Settings: meeting reminders keep the one-click times and add Custom…: any
  number of minutes, hours, days or weeks before, and as many reminders as you
  like. Each calendar can have its own reminders, under its name in Calendars
  (#292).

## 1.99.2 - 2026-11-05

- Calendars: Add calendar uses the private area you are on, instead of a
  shared area it remembered from before.

## 1.99.1 - 2026-11-05

- Calendars: when your area counts as shared, Add calendar says why and offers
  "Only I use this area" instead of asking you to make a new one.

## 1.99.0 - 2026-11-05

- Calendars: simpler. A list with Sync now, each calendar showing who sees it
  and when it last synced; add a calendar with just a link and a name (private
  by default); sharing, sync and remove live on the calendar itself; one
  reminder choice (Off to 1 hour, saved at once); meetings left by removed
  calendars are reviewed in one place. On the Journal, "Import calendar"
  shows when you open the date picker.

## 1.98.0 - 2026-11-05

- Settings: a folder shared only with yourself on other devices can be marked
  "Only I use this folder", so Calendars works in it.

## 1.97.0 - 2026-11-05

- Settings: the Journal's date box has a 📅 button that opens Calendars, so a
  calendar can be imported from where the meetings land.

## 1.96.1 - 2026-11-05

- Settings: Calendars no longer vanishes in a shared area. It stays and says
  why calendars do not come in there, and to switch to a private area. Help
  finds Settings by calendar, import, ics, ical and outlook.

## 1.96.0 - 2026-11-05

- Ways to run GroupToDo: a new help topic sets the four ways side by side:
  the web address, the downloaded file, and serve.py with or without a folder
  of its own. Tick what matters, such as calendar links, and what you cannot
  do, such as install Python, and it names the way that fits and how to start
  it. The way you use now is marked.

## 1.95.0 - 2026-11-05

- Vault and sync: the importer reads Dynalist and Workflowy exports. Pick the
  folder of .opml files (a .txt with no .opml beside it works too). Each
  document becomes a page, a folder a namespace you give a meaning, a checkbox
  or checkmark a task, and a note stays under its line.

## 1.94.1 - 2026-11-05

- Vault and sync: the importer puts every page in exactly one row, so the row
  counts add up to the pages in the vault. area, alias, title and settings are
  no longer page types. ppl/ becomes people, hold becomes active, and week
  journals (2026-W44) come across. GroupToDo's own folder guides are left out.

## 1.94.0 - 2026-11-05

- Vault and sync: GroupToDo-Importer.html is now three steps. It detects Logseq
  or Obsidian itself, fills in your name and area from the vault, and picks
  what each folder, tag and status becomes. Signals that mean the same thing
  share one row. The summary updates as you change a row, and Preview diffs
  opens a dialog. An @word becomes a context only if it names a context page
  or a usual context such as @home (#288).

## 1.93.3 - 2026-11-05

- Vault and sync: GroupToDo-Importer.html can file pages as Vision (horizon 4),
  Purpose and principles (horizon 5), E-mail and Review. Purpose and vision
  are one page each, so several pages chosen as Vision become one, each under
  its old title (#288).

## 1.93.2 - 2026-11-05

- Vault and sync: GroupToDo-Importer.html also asks about a #tag on a page's
  first line and short page properties such as status:: Active, in front
  matter or as key:: value. Give #Active or status: active a meaning, such
  as Project, active, and those pages are filed that way. A #tag further down
  stays on its line (#288).

## 1.93.1 - 2026-11-05

- Vault and sync: GroupToDo-Importer.html asks instead of guessing. Every
  folder and namespace starts on Choose…, the area has no default, and @word
  as a context is off until you tick it; it shows how many it found. A short
  code such as PR/A still gets its own row (#288).

## 1.93.0 - 2026-11-05

- Vault and sync: GroupToDo-Importer.html reads PR/A, PR/X and PR/C as
  active, completed and cancelled projects (1/, 0/, -/; S and W as someday and
  waiting), &/ as people, #/ as organisations and @word as a context. A plain
  #Work stays a tag. It asks which area the vault is, such as Work or Personal,
  and writes into that folder (#288).

## 1.92.0 - 2026-11-05

- Pages › Mind map: Children on a task has + New child (a next action) and + New parent (a task above it in the project). Each is a line
  that starts with a link to today.

## 1.91.1 - 2026-11-05

- Pages › Mind map: the name box suggests p/Anna. Examples in the help, docs,
  mockups and tests now use made-up people and made-up work (#286).

## 1.91.0 - 2026-11-05

- Journal: feedback is reviewed one item at a time. Since you were last here
  shows only how many comments wait, and Review opens the first. Each shows
  who wrote it, the project or to-do it is about, and Edit and Reply. It stays
  open until you choose an outcome: Continue (with a next action), Close,
  Cancel or Someday/Maybe for a project; Keep, Complete, Cancel or
  Someday/Maybe for a to-do. Ending work with open tasks asks first. An
  imported reply closes nothing by itself: its words are filed as comments and
  the review starts. History shows the outcome. Status changes stay in
  History (#285).

## 1.90.1 - 2026-11-05

- Chores: the help topic is shorter again, six steps and under 90 words before
  its More fold. Refs #282.

## 1.90.0 - 2026-11-05

- Chores: Due now and Coming up this week show the time they take, such as
  1 h 15 min + 1 unsized. Chores without a time are counted, never guessed.
  Print ends with the week total and chore count, and a line per person when
  whose is shown (#282).

## 1.89.0 - 2026-11-05

- Keys on a line (#281, #280): in a Markdown table, a Table button opens Row,
  Column and Alignment. Insert a row or column, move it, delete it, and set a
  column left, centre or right, without typing a |. Only the commands that fit
  the caret are shown, the header and the |---| line stay put, and each
  command is one Undo.

## 1.88.2 - 2026-11-05

- Chores: a task can take any time, not just 15, 30, 45 or 60 minutes (#283).
  Type #5m, #90m, #1h30m or #2h15m, and every total, the calendar end time and
  I have 20 min use the real minutes. The dots stay as a rough size. In
  + New chore and Log a chore, How long is now one Duration field: type a time
  or pick 15m, 30m, 45m or 1h. Points are unchanged.

## 1.88.1 - 2026-11-05

- Projects: Share → Readable page (HTML) now saves the file. The share sheet
  was offered for a page type the browser would not send, and nothing came out.
  It is checked against the real file type now, and falls back to a download.

## 1.88.0 - 2026-11-05

- Projects: ⋯ → Share has a third shape, Readable page (HTML), for a project
  that moves to someone outside GroupToDo. One file with the outcome, where it
  stands, open and done steps, and one history, oldest first: chats, Told
  entries, and the lines from day pages that link to the project (only those
  lines). Links and properties are plain words. It prints, saves as PDF, and
  has buttons to take the steps and history out as CSV or markdown. Fixes #276.

## 1.87.1 - 2026-11-04

- Updates: Check now no longer says it could not reach GitHub. The page policy
  now lets the update check read CHANGELOG.md from GitHub. Fixes #256.

## 1.87.0 - 2026-11-04

- Vault and sync: Settings is now rows of label, value and one action, in
  groups (Vault & sync, You, Preferences, Personal, GroupToDo). Planner and
  usage statistics moved to Integrations, the sync server and Check folder to
  Advanced, name and photo to Profile, area type and colour to Area. Chores,
  phone/place links and context check are single lists of choices. Signing with
  by:: and done_by:: is always automatic. Nothing stored is changed.

## 1.86.0 - 2026-11-04

- Weekly review: now a reading of Projects (Weekly review in its switch) rather
  than a place in the sidebar, with a way back to Projects. Marking the review
  done flies you through a starfield of your project cards: click one to make a
  star, and music builds up to a finale at 50. Celebration in the review turns
  it to no sound or off, and reduced motion gets a still card. Fixes #223.

## 1.85.0 - 2026-11-04

- Chores: + New chore has Custom... in How often (opens Repeats, so every
  2nd tuesday or every 3 weeks work) and Pick a date... in First one. Fixes #279.

## 1.84.1 - 2026-11-04

- Writing a chapter: the page's ... menu has Put back, which turns
  putback:: yes on or off for that page. Refs #254.

## 1.84.0 - 2026-11-04

- Writing a chapter: Put back is no longer only for darlings. Add
  putback:: yes to any page and a line refiled there remembers where it came
  from; the page gets a Put back button that returns it. Darlings is now just
  such a page. Part of the outliner-roots clean-up. Refs #254.

## 1.83.4 - 2026-11-04

- Writing a chapter: Beats (%%), Script, the thought, sound and written
  marks and Kindle notes import are gone. A line that starts with %% or holds
  a {.thought} mark is now an ordinary line, counted like the rest. Part of the
  outliner-roots clean-up. Refs #254.

## 1.83.3 - 2026-11-04

- Book › Revise: a chapter that moves on a stage is no longer copied to
  8/snapshots, and Revise no longer shows what changed since. Part of the
  outliner-roots clean-up. Refs #254.

## 1.83.2 - 2026-11-04

- Chores: the help topic is shorter, six steps. Fixes #217.

## 1.83.1 - 2026-11-04

- Weekly review: the #reflection line is written on the week page, not on a
  day page. A line an older version put on a day page is still found. Fixes
  #217.

## 1.83.0 - 2026-11-04

- Refile (Alt+G) lists the projects, responsibilities and contexts the line
  already links to first, in the order they appear, marked linked. The first
  one is chosen, so Alt+G then Enter files it there. (#278)

## 1.82.0 - 2026-11-04

- Chores: + New chore suggests the chores you already have, so Vacuum is the
  same chore in every room. A new name is offered next time, in New chore and
  Log a chore. Group by Room or Chore: by chore shows how many rooms and how
  long in all, and Print follows the grouping. Fixes #260.

## 1.81.0 - 2026-11-03

- Keys on a line: "Copy as plain text" in the line menu, and a "Copy text"
  button on the line toolbar, copy the line as plain words: the state and the
  title, without links, brackets, #tags, properties or the lines below.

## 1.80.1 - 2026-11-03

- Keys on a line: Ctrl+Enter now passes through Cancelled after Done and
  before turning the line back into a note.

## 1.80.0 - 2026-11-03

- Keys on a line (#273): a "To area" button on the picked-lines bar and on the
  line toolbar moves the lines to another area. Pages they link to move
  along. A page other pages also link to is mirrored instead, and a message
  says so.

## 1.79.1 - 2026-11-03

- Keys on a line: the button at the foot of the page that makes a line a
  responsibility now says "Responsibility", not "Area".

## 1.79.0 - 2026-11-03

- Keys on a line (#272): Ctrl+click picks a line, or drops it again, so you
  can pick every other line. Drag to pick now also starts on plain lines
  that do not begin with "- ".

## 1.78.1 - 2026-11-03

- Natural planning (#266): in Who it is for, a person is found by an alias
  too, and an alias is never offered as a new name.

## 1.78.0 - 2026-11-03

- Timer (#270): click or drag round the dial. Where you point is the
  minutes. Inside the ring it is silent; outside it rings. The middle starts
  the usual length or stops. The bell turns the alarm on or off, even while
  it runs, and keeps the time left.

## 1.77.0 - 2026-11-03

- Keys on a line (#269): write |Name|Phone| and press Enter to start a
  table. Enter adds a row, Tab goes to the next cell, and Enter on an empty
  last row leaves the table. The file keeps it as a Markdown table.

## 1.76.0 - 2026-11-03

- Keys on a line (#268): ( [ or { puts in the closing bracket too, with the
  caret between. In a word, or on picked words, the brackets go around them.

## 1.75.1 - 2026-11-03

- Dates and reminders (#265): a new date is Due by default, from Alt+D and
  everywhere else. Pick Scheduled in the date box to make it a start day.

## 1.75.0 - 2026-11-03

- Repeat and routines (#267): click the ↻ on a line, or press Alt+R, to open
  Repeats. Pick how often, then Save.

## 1.74.2 - 2026-11-03

- Dates and reminders (#265): a click on a date now says if it is Due or
  Scheduled. Pick the other one to switch it, then Save.

## 1.74.1 - 2026-11-03

- Links and aliases (#262): a name offered while you type now follows the
  key chosen in Settings > Writing. With Enter chosen, Enter takes it, in
  every place that offers names.

## 1.74.0 - 2026-11-03

- Dates and reminders (#263): a step takes its parent's date. An open step
  with no date of its own answers to the nearest dated line above it, so it
  shows under Due
  Today & Late and Next 7 days, sorts by that date and turns late with it.
  Nothing is written to the step; move the parent's date and its steps move
  too. A step's own date always wins, and a done line above gives no date.
  Setting a date that puts a step after the task above it, or a task before
  one of its steps, shows a warning; the date stays as given.

## 1.73.1 - 2026-11-03

- CLAUDE.md: the rest of the code navigation rules (#264). Do not explore
  directories to learn the architecture, reuse what the session has found,
  and run the targeted test before widening the search.

## 1.73.0 - 2026-11-03

- Names as you type (#258): with several areas on, a person's row in the
  list shows their area, in the area's colour, so Kenneth from Work and
  Kenneth from Home are told apart before one is taken. The link written is
  [[Kenneth Aar]] as before, with nothing about the area. With one area on,
  nothing is added. Wherever names are offered: a line, the capture box, a
  comment, a waiting-for.

## 1.72.3 - 2026-11-03

- Vault and sync (#181): a big folder opens in a new order. Today's journal
  is read alone and shown first. Then come yesterday back to a month, the
  active projects, the contexts, the people and the organisations, each on
  screen as soon as it is in. Until a file is read, a project, context,
  person or organisation is there by its file name, and a project waiting for
  its file is not called stuck. Waiting, someday, done and older days follow
  as before.

## 1.72.2 - 2026-11-03

- The built `grouptodo.html` is 23% smaller (no change to what the app does):
  the build leaves out comments, indentation and blank lines, 3.17 MB down to
  2.42 MB. The source in `src/` is as it was. `node build.mjs --readable`
  builds the file with them in, for reading it or matching an error to a line
  (#259).

## 1.72.1 - 2026-11-03

- The source is split up (no change to what the app does). The stylesheet is
  `src/css/` in pieces, every function is its own file under `src/js/`, and
  the icons are SVG files in `src/assets/`. `node build.mjs` joins them into
  `grouptodo.html`, which is still the one file that ships and still opens
  from a folder, a share or a phone. A pre-commit hook
  (`git config core.hooksPath .githooks`) builds it on every commit, so only
  `src/` is edited (#259).

## 1.72.0 - 2026-11-02

- Contexts › Sort (#257): every context as a tree, to stack one on another.
  Drag @kitchen onto @home and it is @home/kitchen, its tasks and links with
  it; drag it to the top line and it is on its own again. Move… on each row
  does the same without dragging, on a phone or with the keyboard, and Undo
  puts it back. Contexts › Cards is the page as it was.

## 1.71.2 - 2026-11-02

- Contexts: a card with contexts inside, like @home, takes the whole row and
  lists them in columns (#206). Each is one line: a long name is cut short,
  and to do, late and fresh line up under each other.

## 1.71.1 - 2026-11-02

- informed::, which an update you send writes on each task, no longer shows
  under the task line (#174). It stays in the file, and Inform still counts
  from it.

## 1.71.0 - 2026-11-02

- Chores › + Log a chore (#239): count work done at home that has no
  rhythm, like laundry or a sick child's bed. Pick what (what you did before
  is offered, with its room and size), room, how long, who did it and when.
  It writes one done line on that day's page, with done_by::, so Points,
  whose turn and the Report's "who carried what" count it.
- + New chore › How often › As needed: a chore with no rhythm. It never gets
  a bar, never turns late and never goes on Next or the Journal. It sits in
  its own As needed fold on Chores, with when it was last done and Did it,
  which logs it in one tap.
- Points says how many of each person's chores were logged.

## 1.70.0 - 2026-11-02

- Updates (#256): once a day the app looks on GitHub for a new version.
  When one is out, a note in the corner says what it brings, with Download
  now (or Update now on the hosted copy) and See what's new. New vN beside
  the name, top left, stays until you have it.
- What's new: the first time a new version starts, it shows what has come
  since the version you ran last, each with How it works for its help topic.
- Still missing a key feature? What's new and the help end with Suggest a
  feature, Report a bug and Star on GitHub, the version filled in.
- Vault & sync › More › Updates turns the daily check off, or checks now.
  Only the list of changes is fetched; nothing about you is sent.

## 1.69.0 - 2026-11-02

- One world, several books (#255): an area can hold a series. Each book is
  a page in `8/book/` with its own chapters, stages, goals, dialogue and
  protagonist, and all of them share the area's people, places and things.
  `8/book.md` still counts as a book. A tab per book switches between them,
  and Settings › Book picks the book and its place in the series
  (`order::`). A new book can go in an area that has one already.
- Cast shows who is in this book's scenes, and anyone in no book yet; All
  books shows the whole series. Timeline and Plot can read all the books as
  one story too.
- Open a chapter, and its book is the one shown, with its own dialogue style
  and words a day.

## 1.68.0 - 2026-11-02

- Book › Revise (#254): where the text could be tighter, a row per chapter:
  how hard it reads (LIX), words a sentence, sentences over 30 words, the
  share that is talk, telling words (felt, saw, realised), adverbs, and a
  word used twice within a few words. Click a chapter for the sentences, and
  one of them to go to it. Under it: the words you use most, and a fact on a
  person page (`eyes:: green`) the text says otherwise.
- Snapshots: when a chapter moves on a stage, a copy of it as it was is kept
  in `8/snapshots/`, archived. Revise shows the paragraphs new and gone
  since.

## 1.67.0 - 2026-11-02

- Book › Read (#253): the whole book as one text, each chapter under its
  name, in Prose. Change it as you read: it is the chapters' own pages.
  Beats and Focus work as on a chapter.

## 1.66.0 - 2026-11-02

- Kill your darlings (#252): `/darling` on a line in a chapter cuts the
  sentence the caret is in, or at the start of the line the whole paragraph,
  or on a scene's `##` line the scene. ✂ on a chapter in the Book view takes
  the chapter out of the book. What is cut goes to `8/darlings.md` with where
  it came from, and is not counted. Darlings in the Book view lists them;
  Put back returns each where it was. The words cut show beside the goal.

## 1.65.0 - 2026-11-02

- Book › Plot (#251): each plotline across the chapters. A plotline is a name
  in a scene's `plot::`; it gets a row, each chapter a column, and the
  scenes that move it on sit in their chapter. A plotline left alone for
  three chapters or more is tinted there. Scenes with no plotline are listed
  under it, a click away from giving them one.

## 1.64.0 - 2026-11-02

- Book › Timeline (#250): when each scene happens in the story, against the
  order the book tells them. `when::` under a scene's `##` line is read as a
  day (`Day 3`, `Day 3, evening`) or a date (`1987`, `1987-06-14`). Time runs
  across, a row per point of view, and each scene carries its number in the
  book. A scene told after one that happens later is marked ↶.
- Under it: the scenes told out of order, a character in two places at the
  same time, and the scenes with no time yet.

## 1.63.0 - 2026-11-02

- A book's characters are the people of its area (#247): person pages, made
  and kept as People does, with their aliases. + New character is People's
  New person, and + Make a page makes a person page. Somebody who uses the
  app is a writer, not a character. `type:: character` is no longer read.
- Setting up a book writes `8/place.md` and `8/thing.md`, the templates a new
  place or thing starts from.

## 1.62.0 - 2026-11-02

- Book › Relations (#249): the characters and what ties them. A line joins
  two who share a scene, thicker for more scenes and talk; a dashed line is a
  tie only their pages name (`sister:: [[Mira Berg]]`), with its name on it.
  The protagonist sits in the middle. Click a character to see only their
  ties; pick two chapters to see a part of the book. The ties are listed in
  words under it, strongest first.

## 1.61.0 - 2026-11-02

- Script mode (#248): Script on a chapter, or `/script` on a line, writes
  talk fast, as a play. A row per line with the speaker in front: Enter
  starts the next row with the next speaker, Tab changes who speaks, and the
  chips pick who is talking (the scene's people first). Ctrl+Enter puts it
  in the chapter as prose, in the book's dialogue marks, with "said Anna"
  only where a reader could not tell who speaks. `said::` in 8/book.md is
  the word used (said, sa, sagte by style).

## 1.60.0 - 2026-11-02

- Book has tabs: Chapters, and now Cast (#247), the story bible. A page in
  the book's area with `type:: character`, `place` or `thing` is in it, and
  so is anybody a scene names in `pov::` or `with::`, with + Make a page.
- Each one shows the scenes they are in, those seen through their eyes, their
  share of the talk, and their first and last chapter.
- A character shows four signs of depth, whatever their sex or love: a goal
  of their own (`wants::`), a change (`arc::`), scenes without the
  protagonist, and talk with others about something other than the
  protagonist. Missing ones show in the warning colour; the first two can be
  written from there. The protagonist is `protagonist::` in 8/book.md, or
  the one who sees the most scenes.
- Who speaks a line is read from the text: the name outside the quotes, or
  else back and forth between the two talking.

## 1.59.0 - 2026-11-02

- Marks for what is not plain prose (#246): `/thought`, `/sound` and
  `/written` (a letter, a sign, a message) put an empty mark at the caret to
  write in. They are kept as Pandoc spans, `[I must go]{.thought}`, so a tool
  that makes a book of the file keeps them. In the app a thought is in
  italics, a sound in spaced italics and what is written in type. The marks
  are not counted as words.

## 1.58.0 - 2026-11-02

- A book can say how its speech is set (#245): Settings > Book > Dialogue
  picks “English”, ‘British’, «Guillemets», „German“ or – Dash
  (`dialogue::`). In its chapters a `"` you type becomes the right opening
  or closing mark, `'` an apostrophe or single quote, `--` a dash and `...`
  an ellipsis. With Dash, `- ` at the start of a line becomes `– `.
- Tidy the book sets what is already written the same way; Undo puts it back.

## 1.57.0 - 2026-11-02

- A chapter page has Outline and Prose (#244). Prose shows plain paragraphs:
  no bullets, no steps in, and the line you write in stays in the middle of
  the screen. Focus hides everything but the page; Esc brings it back.
- A line that starts `%%` is a beat: what happens, the outline the prose is
  written under. `/beat` puts the `%%` on or takes it off. Beats are not
  counted or exported, and Prose can hide them.
- The words you wrote today show on the chapter and in the Book view.
  Settings > Book sets a goal a day (`daily::`).

## 1.56.0 - 2026-11-02

- A chapter can be cut into scenes (#243). A line that starts `## ` starts
  one, and it runs to the next. Values on that line say who sees it
  (`pov::`), who else is in it (`with::`), where (`place::`), when in the
  story (`when::`), its plotlines (`plot::`) and what happens (`synopsis::`).
- The Book view lists a chapter's scenes under it, with who sees it, when and
  its words. Click one to write in it; ✎ sets its name and values; + scene
  adds one at the end.
- The `## ` line is not counted as words. Export puts `* * *` between scenes.

## 1.55.0 - 2026-11-01

- A book has a name, a subtitle and a synopsis (#242). The Book view shows
  the name, the subtitle on the first line under it, then the synopsis; Edit
  changes them. Setting a book up asks for its name and the area it goes in
  (this one, another without a book, or a new one). One book per area.
- Each chapter can have a synopsis, under its name in the Book view. It is
  kept on the chapter page as `synopsis::`, and is not counted or exported.
- Drag a chapter onto another to move it, or press Alt+Shift+↑ ↓.
- With books in more than one area, the Book view has a tab per book.
- Export starts with the book's name and subtitle. The words so far are now
  beside the bar, not in the heading.

## 1.54.1 - 2026-11-01

- Add a chapter offers plain pages again, not only notes (#240).

## 1.54.0 - 2026-11-01

- In an area with a book, the names offered as you type are that area's own
  (#241): after `[[`, `@` or `#`, and while typing a word. Its pages and
  notes (characters, places) are offered too, but not its chapters. Names
  that link by themselves come from that area only, and a page is never
  linked unasked. Other areas are as before.

## 1.53.0 - 2026-11-01

- An area can be set up for writing a book (#240): Settings > Book > Set
  up for writing a book. A Book view (g b) lists the chapters in order, each
  with its stage (Outline, Draft, Revise, Done) and its words, and a bar
  for the words against the goal and the chapters done. Click a stage to
  move it on; Export puts the whole book in one markdown file. Settings picks
  the goal and the stages and moves the chapters with ↑ ↓. It is all kept in
  `pages/8/book.md` (a `[[page]]` per chapter, `target::`, `stages::`), and
  each chapter page says `stage:: Draft`. Task lines in a chapter are work on
  it, so they are not counted or exported. Set up also adds a Chapter task
  type and a Words tracker. Back to the default takes the page away; the
  chapters stay as pages. Without the page nothing changes.

## 1.52.0 - 2026-11-01

- The sidebar can be shaped per area (#238): Settings has a Sidebar section,
  a box per view to show or hide it and ↑ ↓ to move it, past a line into the
  next group. It is kept in `pages/8/sidebar.md` (one line per view, `---`
  between the groups, `hide::` for the ones left out), so everyone in the
  area sees the same. Settings is always shown, keys like g n still open a
  hidden view, and Back to the default takes the page away. Without the page
  the sidebar is as before.

## 1.51.1 - 2026-11-01

- Projects comes up sooner when a big folder opens (#181). The active
  projects (folder 1) are read on their own, first, and shown as soon as
  they are in; the week's day pages, people, contexts and organisations
  follow, then the rest. Projects also skips the look-alike check until the
  whole folder is read, instead of redoing it at every step.

## 1.51.0 - 2026-11-01

- On a phone the app opens on Next, the list of what to do now, instead of
  the Journal. Switching area on a phone lands there too. A wider screen
  still opens on the Journal, and a link still opens what it points at.

## 1.50.1 - 2026-11-01

- The Journal no longer shows the @context chip in the top bar (#168). The day
  page is not filtered by context, and on a phone the chip took a row of its
  own; now the area button sits in the top row beside ?. Next and the other
  views still show it.

## 1.50.0 - 2026-11-01

- The Journal's week fills a wide screen, with one area too, not only with
  several (#211). The seven days share the window, and a task in a day wraps
  over more lines instead of ending in "...".
- Next, Waiting for, People, Organisations and the Projects list spread out
  on a wide screen, and a long list of rows flows into columns, as the boards
  do. Pages and the help keep their line length.
- Settings > Styles has Content width: Narrow keeps the one reading column
  everywhere, Wide is the default, and Full takes the whole window. Under
  1100 px nothing changes, so a phone keeps its one column.

## 1.49.0 - 2026-11-01

- A chore's next round goes on the Journal, not beside the last one on the
  room page (#212). Daily chores and ones tied to a day (every monday,
  weekly on mon, thu, monthly on the 15th) go on that day's page. Weekly,
  every 2 weeks and monthly go on that week's page. The done line stays
  where it was ticked, so a room page no longer fills with done lines.
- The next round says its room, `[[c/home/kitchen]]`, so Chores, room
  freshness and whose turn still find every round.
- A chore ticked on a week page puts its next round in at once, like any
  other chore. A new week page no longer copies last week's chores, so a
  chore is never there twice.

## 1.48.0 - 2026-11-01

- Chores has a Print button beside Away until... (#235). It prints what is
  due now and this week on one sheet for the fridge, by room in the order of
  the room sort: a box to tick, the chore, LATE or its day, how often, the
  time from its size and whose turn it is. Nothing to set: it takes the room
  and whose chores the view shows.
- The browser's own Print now gives the whole view on every screen, not just
  what fits on it: no sidebar, top bar or buttons, and the closed folds open.

## 1.47.0 - 2026-11-01

- Chores work for the people at home who never open GroupToDo (#236).
  Mark somebody Household on their person page (it writes `household:: true`)
  and they take turns at the chores with the members.
- A chore handed to a household person stays a task, on Chores, instead of
  going to Waiting for: somebody in the house ticks it off for them.
- Ticking off a chore handed to somebody gives them the points, whoever
  ticks it: `done_by::` gets their name. "By ..." in the Done box says it
  was somebody else, and the next one's turn is worked out again.
- Chores has a chip for each person beside Mine and Everyone, so a child can
  be shown just their own chores on a shared tablet.

## 1.46.9 - 2026-11-01

- On a phone the "Done" toast is a thin strip along the top edge, the full
  width of the screen, with tighter padding and buttons (#80). Before, it
  was narrower than the toasts below it and stood out more.

## 1.46.8 - 2026-11-01

- The "Done" toast sits at the very top edge, above any other toast, so it
  covers less of the page (#80). With one thing in it, Backdate, Undo and
  the rest share the top row with History, and the name gets the whole
  line below. With more, each keeps its buttons beside its own name.

## 1.46.7 - 2026-11-01

- After "Allow access" the area no longer says "browser only - no files"
  while its folder is read (#232). Since 1.46.6 the folder is read behind
  the screen, and each save meanwhile put that back. Now it says "reading
  the folder..." until the folder's pages take over.
- A folder that cannot be read is asked for again, so "Allow access" can
  try once more. Before, the area stayed on browser storage without a word.

## 1.46.6 - 2026-11-01

- "Allow access" no longer hangs on "Opening area..." (#232). Since 1.46.4
  the screen waited until the folder was listed and today's files were read,
  and on a phone that can take minutes. One file a sync app has not
  downloaded yet could hold it forever. Now the area shows at once, the
  folder is read behind it, and today's page from the folder takes over
  when it is in.
- A file that does not answer in 20 seconds is skipped and left as it is in
  the folder, like a file that will not open.

## 1.46.5 - 2026-11-01

- A phone on a folder no longer asks you to send the vault file (#179). The
  phone drops the folder's permission each time the app closes, and until
  "Allow access" the area reads from browser storage, so it was taken for a
  phone with no folder. A folder area is now a folder area while it waits:
  what you do meanwhile goes up to the folder once it is allowed.

## 1.46.4 - 2026-11-01

- No day page is made while an area waits for its folder (#232). After a
  fresh download the folder needs your permission again, and browser
  storage holds only what the folder has not taken yet. So today's page was
  made from its templates alone. Now the day waits for the folder, and is
  made from the templates only if the folder has none.
- On "Allow access" the folder is read today first, as at start-up, not
  shown behind the browser copy.
- What browser storage kept for a folder is merged into the folder's page,
  line by line. Before, a newer browser copy replaced the page whole.

## 1.46.3 - 2026-11-01

- Today's journal shows what is written in it, not only its templates
  (#232). Read before its file was in, the day was poured from its
  templates, and that page was kept over the file until a line typed and
  saved merged the two. Now the two are merged as soon as the file is read,
  and nothing of either is dropped. The fix in 1.46.2, which started the
  area over from the folder, is taken out again.

## 1.46.2 - 2026-11-01

- After a fresh download the journal shows the folder's pages again as soon
  as you allow the folder (#232). Until then the area is read from browser
  storage, and on "Allow access" it stayed on that old copy while the whole
  folder was read behind it. The screen only caught up once you had typed a
  line and left it. Now it starts over from the folder, today first.

## 1.46.1 - 2026-11-01

- The Journal on a phone is the day page, as Next is its list (#222). The
  heading is one row: Journal, the day and ⋯. Day or Week, the trackers,
  what is due, Next 7 days and History fold behind the ⋯, and a red dot on
  it says something is late.
- Next says no "on your plate" beside its name, and on a phone Filter ▾ and
  List ▾ always stay on one line (#224).

## 1.46.0 - 2026-11-01

- The page on the right follows the review (#177). Open the page on a card in
  Weekly review › Projects or › Actions, and each next card dealt shows its
  page there too. Closing the pane, looking at another page there, pinning
  or leaving the review stops it.

## 1.45.7 - 2026-11-01

- A todo made into a project loses its TODO (#234). The line became the
  project's link but stayed a task, so it was counted twice. The project
  carries the status now. Making it a task again puts the TODO back.

## 1.45.6 - 2026-11-01

- Work is no longer lost when the installed app and a tab are open at the
  same time (#233). Both use the same browser storage, and each kept the
  copy it read at start. The one left open with an old copy saved that copy
  over what the other had just saved. Now a save is merged with what is
  stored, as a folder's is, so nothing either window wrote is lost. And each
  window tells the others what it saved, so they show it too.

## 1.45.5 - 2026-11-01

- A line typed in the journal while the area was still loading is kept
  (#232). When the rest of the area came in, the page was swapped for a
  fresh copy of its file, and the line went into the old copy and was lost
  when you left it. Now a page whose file has not changed stays the same
  page, the page you are typing in is never swapped, and the screen catches
  up once you stop typing.

## 1.45.4 - 2026-11-01

- The first screen is drawn once at start, not twice in a row (#231). On a
  big vault each drawing takes a second on a phone.

## 1.45.3 - 2026-11-01

- A big area kept in browser storage opens quickly (#230). It read and
  sorted every page before showing anything. Now it opens on today's pages,
  as a folder does, and the projects, people and older days come in behind.

## 1.45.2 - 2026-11-01

- An area on a GroupTodo server opens quickly (#229). It used to fetch every
  file just to see that the server was there, then fetch them all again to
  open the area. Now a ping says it is there, and a big vault opens on
  today's pages while the rest comes in behind, as a folder does. A server
  that has gone quiet is given up on after a few seconds instead of holding
  the start.

## 1.45.1 - 2026-11-01

- Opens quickly on a weak network (#228). The installed app used to wait
  for the network on every start, as long as the browser would, before it
  used the copy it keeps. Now the network gets 2.5 seconds; after that the
  kept copy opens and the new one is fetched for next time. serve.py says
  "not changed" instead of sending the 3 MB app again, and sends it zipped
  (0.9 MB) when it has changed.

## 1.45.0 - 2026-11-01

- Next on a phone shows the context you seem to be in (#226), with Show all
  beside it for the hour. The guess is learnt on this device from what you
  pick, a context or To do or Chores: the hour, the day, work hours or not,
  the phone upright or on its side, wifi or not, and the place, if the
  browser may say. It speaks once it is fairly sure; before that, Sense
  where I am's rules, if set up. Sense where I am uses what it learnt too.
- No nagging to send or bring in the vault file on a folder a sync app
  such as Syncthing keeps (#227): a folder or a GroupTodo server on a phone
  has no file to send, and a PC on a folder no longer asks for the phone's
  file unless one was brought in within two weeks. The start-of-day nudge
  has "The folder syncs itself" to stop it for good.

## 1.44.0 - 2026-11-01

- Next on a phone is To do or Chores (#225): two halves at the top, each
  with a badge of how many are open. Before and after work hours, and on
  days off, it opens on Chores; in work hours, on To do. Work hours are your
  work_hours::, else weekdays 8 to 16. A tap picks the other side until the
  next change of shift. A wider screen keeps the Chores chip.

## 1.43.0 - 2026-11-01

- Next on a phone is a plain to-do list (#224). The filters, sort and
  context chips fold behind one Filter button in the heading, which counts
  what is filtered away. A row is a round tick, the @context before the
  words, and one quiet line with the project and "Due …". The ⋯ goes:
  tap the row, or hold the tick, for the rest. A wider screen is as before.

## 1.42.4 - 2026-11-01

- Next's heading is one row on a phone (#224). The line beside the title
  reads with it, "Next on your plate", and ⤓ Export to Excel moves into the
  area menu, as on Waiting for and Projects. A wider screen keeps ⤓ in the
  heading.

## 1.42.3 - 2026-11-01

- On a phone ⇧ Send the vault file moves from the top bar into the area
  menu, as its first row (#168). The area button carries the dot for changes
  not sent yet. A wider screen keeps ⇧ in the bar.

## 1.42.2 - 2026-11-01

- On a phone the area button sits at the right end of the row with the next
  meeting and the @context, instead of on a row of its own (#168). With
  nothing on now it stays on the top row.

## 1.42.1 - 2026-11-01

- On a phone the day pager stands beside "Journal", on the heading's row, so
  the Journal's top is a line shorter (#222). Day, Week, Trackers and History
  go on the row under it.

## 1.42.0 - 2026-11-01

- The Journal on a phone, after a "Don't make me think" review (#222).
  - The day is said in words over the date box, "Sun, Nov 1 · Today", on a
    row of its own; a tap on it opens the date box. The weekday was hidden
    and the box too narrow to show its date.
  - Trackers, History and People are words, not 📊 ⏱ 👥.
  - The Due tab is one line: "Due", its bar, done of all ("0/3") and what is
    late. A wide screen still says "Due Today & Late" and "open · done".
  - An empty @context tab goes; the @context chip at the top says it already.
  - With one area the card does not say "Journal" again; the area's name is
    the way to focus on it.
- The area over a day page is a quiet eyebrow with a dot of its colour, not a
  coloured pill, so red is left for what is late. ✎ and 📌 there are grey.
- A meeting on its day page starts with its time, "12:00–13:00 Lunch", and
  two meetings that share time are marked "⚠ Overlaps …".
- A #tag is grey: the teal is the @context's alone.
- The next meeting at the top says "at 12:00" while it is more than an hour
  off, and counts down in the last hour.
- On a phone the capture field says "Capture" instead of a cut-off example,
  and the ⋯ line menu is a bigger target on a touch screen.

## 1.41.0 - 2026-11-01

- The weekly review walks on from Projects to Reflect, and from Reflect back
  to Steps (#216). When the last Projects pass was done there was no button
  onward, so the review lost its flow right before looking back.
  - When the Someday pass has nothing left to weigh, its end card has a
    primary **Reflect ›**, and says what is next. With nothing to reflect on
    (no intentions, no events or feelings this week), it is **Steps ›**
    instead, where the review is marked done.
  - Reflect ends with **Steps ›**, so Clarify › Actions › Projects › Reflect ›
    Steps can be walked without looking for the next tab.

## 1.40.0 - 2026-11-01

- Chores sorts the rooms by freshness, and has a board (#213). With 20 rooms,
  finding the ones that need you meant scanning every bar for its colour.
  - A sort beside the rooms: Name, Stalest first or Freshest first. This
    device keeps it, as it keeps the room you picked.
  - Grid or Board. The board has a column for each band the bars already
    use: red under 25%, yellow to 49%, green from 50%, each with its count.
    The columns and the cards in them follow the sort. A long column shows
    five rooms and a "+ n more" line.
  - A card per room: how fresh it is, how many are due, soon and ok, the
    time the due ones take by their size, and whose turn is next. Click it
    to see only that room's chores, as a room chip does.
  - A room picked on the board gets a close-up: the same facts with labels,
    the stalest chore, the next one up, the last one done and how many are
    on hold.
  - On a phone the columns stack, red first.

## 1.39.0 - 2026-10-31

- The weekly review's Actions leaves chores on track out (#215). Every open
  chore used to be dealt as a card, so an area with 60 chores had 60 cards to
  sort before the actions that matter.
  - A chore that comes round by itself needs no decision: it is in none of
    the four passes, and the side says how many were left out, with a link
    to Chores.
  - A chore missed for 2 whole rounds or more (the measure the Chores bars
    use) is dealt, with its repeat and how many rounds it is behind. Vault & sync
    › Chores in the weekly review sets the number; 0 leaves every chore out.
  - Its answers are Still to do, Done already, Change how often (the
    repeat:: dialog), Not this week, Not before next month and Let it go.
  - Done already on a chore puts the next round in at once, for whose turn
    it is, the way a tick on the Chores page does, instead of asking Again?.

## 1.38.0 - 2026-10-31

- Syncthing's conflict copies are merged into their page (#221). When two
  devices saved one page before they had synced, Syncthing kept one version
  beside it as `Name.sync-conflict-....md`, and the app showed it as a second
  page with half the work in it.
  - A conflict copy is no longer a page. Its lines go into the page it is a
    copy of, and the copy is deleted from the folder.
  - The same line in both comes out once. A task done in one copy and open
    in the other is kept once, as done, with the fields and notes of both.
  - Lines a page already had twice on purpose stay twice.
  - A copy whose page is gone becomes the page.
- A line both devices changed while saving (#220) also comes out once now,
  instead of twice.

## 1.37.0 - 2026-10-31

- A folder synced with Syncthing or another sync app no longer has its
  pages written over by an old copy (#220). The app reads a folder when it
  opens, so a tab left open kept the old version of a page that another
  device changed, and the next save put the old version back. That also
  made Syncthing leave conflict copies.
  - Before a page is saved, its file is read again. If another device has
    changed it, the two are merged against the version both started from:
    a line added, changed or taken out on either side carries over, and
    each field of the page keeps the latest edit.
  - Where both devices changed the same line, both versions are kept and
    the app says which page to check. Nothing is lost.
  - While you are typing, the merge waits until you stop.

## 1.36.0 - 2026-10-31

- Calendars moved from the Journal header to Settings (#218), and show there
  only in a private area: the one place a calendar comes into. The ↻ to fetch
  now goes with it. The phone's 📅 icon on the Journal is gone too; a
  calendar that did not come in is still said on Today.

## 1.35.1 - 2026-10-31

- A new project made from a line starts with the line's words as its name
  (#95): Refile's + new project, the loose action's New project for it, and
  the weekly review's New project for it box when you click into it.

## 1.35.0 - 2026-10-31

- The weekly review follows David Allen's three parts (#95): Get clear, Get
  current, Get creative, each one fold holding its steps and then the lists
  done in it, in his order. Get clear: loose actions on the day pages. Get
  current: the action lists (no verb, no context), what is left from past
  weeks and the coming weeks, birthdays, waiting for, then the projects.
  Get creative: someday/maybe. Worth a look and a new Housekeeping fold
  (broken links, lines written twice) come after; nothing is left open
  between the folds, and "Edit the steps" sits beside "Mark the review done".
- The built-in steps are in Allen's order too: papers and inboxes before the
  mind dump; action lists before the calendar; someday/maybe before the
  higher horizons.
- New vaults start with that list. The five-line list earlier vaults were
  started with ("Empty the inbox", ...) is read as the built-in one as long
  as nobody has changed it; a list you have edited stays yours.

## 1.34.1 - 2026-10-31

- Every headline on the weekly review's Steps page folds (#95), not only
  the step sections: Unfinished from past weeks, Calendar and coming weeks,
  Worth a look and each list under it. All are folded until you open one,
  and one you open stays open on this device. A step or a nudge that takes
  you to one of them opens it.

## 1.34.0 - 2026-10-31

- The weekly review's steps fold (#95): each section (Clear, Current,
  Creative) is one line, all folded until you open one. The line says how
  many of its steps are done and, in the section you are on, the next step.
  A section you open stays open on this device. A list without sections
  folds as one, under Steps.

## 1.33.0 - 2026-10-31

- Clarify, one line at a time (#95). The weekly review's Day pages tab is
  now Clarify: instead of a whole day page at once, it shows one loose line
  from your day pages, oldest first, and asks what it is. Seven answers in
  three groups: something to do (to do, waiting for, project), not now
  (someday/maybe, an idea to explore as a note of its own), nothing to do
  (done already, leave it as a note). Each answer says what it writes and
  the key that does the same on a page (Alt+1, Alt+2, Alt+Z, Ctrl+Enter).
  Click an answer, or aim with its number or first letter and press Enter;
  Backspace undoes the last one. A day is marked gone through when each of
  its lines has an answer.
- The Steps list is quieter: only the step you are on shows what it means
  and its buttons; the others are one line each.
- The review's tabs follow the order of the steps: Steps, Clarify, Actions,
  Projects, Reflect.

## 1.32.1 - 2026-10-31

- The look back and the look ahead are on the Weekly review page itself,
  under its title and above the steps, instead of in a Weeks tab of their
  own (#192): what is left from past weeks, then This week, Next week and
  the week after, each with its week page and its days. The step "Calendar
  two weeks back and four weeks forward" takes you there, and says how many
  things are left from past weeks; the calendar is its second button, for a
  longer look. That works in a review list you have already edited too.

## 1.32.0 - 2026-10-31

- Week pages in the Journal (#192). Day | Week beside the date switches
  between a day and its ISO week, 2026-W44; ◀ and ▶ step a week, Today comes
  back to this one. The week has a page of its own,
  journals/<your name>/2026-W44.md, for what belongs to the week and to no
  one day: routines, goals, a focus. Under it the seven days show only what
  is dated on them: meetings and times first, then what is due, what you
  wait for, what starts. A word shows under a line only when it is out of
  the ordinary: "! 2d late", a time, "starts", "waiting". Tick a task off in
  its day; a day's name opens that day. On a phone the days stand one under
  the other, an empty day as one line. The title says how many are late.
- A new week page takes the lines saying "every week" (or repeating weekly)
  from the last week page, unticked. Ticking one off on a week page no longer
  asks about the next one: next week's page brings it.
- [[2026-W44]] opens that week in the Journal.
- The weekly review has a Weeks tab: what is still open on a past week page,
  and what is late, in one list, oldest first, each with a pill to where it
  was written. Under it This week, Next week and the week after, each with
  its week page and its days, to plan in without leaving the review.

## 1.31.0 - 2026-10-31

- In the sidebar, a context with contexts inside it folds them away (#204):
  ▸ beside @home shows Home/Kitchen and the rest, ▾ folds them again. They
  start folded, so a long list stays short, and the one you are looking at
  shows anyway. Which ones are open is remembered on this device.

## 1.30.1 - 2026-10-31

- Typing @ finds a child context by its own name (#208): "@out" offers
  Home/Outside, and "@outside" typed in full is that context, not a new one.

## 1.30.0 - 2026-10-31

- Journal rows are one line each (#209): the state, the context, the words,
  then the project in quiet capitals, and the dates and other chips lined up
  at the right edge before ⋯. Short of room, the project gives way first and
  then the words end in "…". A row is about 36 px instead of 80, so a day of
  due tasks fits on the screen. A chore on its room's own page names the room
  once, by its pill, in every Journal list.
- On a phone, Due Today & Late is grouped by context: each context once, as
  its pill above its rows, the group with the most urgent task first. The
  project is left out there, so the words get the width. On a touch screen
  each row is at least 44 px high, so it is easy to hit.

## 1.29.0 - 2026-10-31

- A bullet journal in every area (#185). A line that starts with `o ` is an
  event and one that starts with `= ` is a feeling; under another line, a
  feeling is about that line. Their dot turns into a quiet ○ or =, they are
  never offered as to dos when you go through your day pages, and they show
  with their feelings under the person or project they link to. Typing `· `
  at the start of a line makes it a to do. Nothing to switch on.
- The weekly review has a Reflect step and tab once an area has intentions
  (`pages/_/Intentions.md`) or an event or a feeling this week. It shows your
  intentions, the week's events and feelings day by day, and Toward and Away
  on each. A pick is written as `toward:: ((id))` or `away:: ((id))` under a
  `#reflection Week N` line on your day page, and you write notes and to dos
  under that line. Intentions also show in the area's Horizons.

## 1.28.0 - 2026-10-30

- Enter takes a suggestion now (#190): a [[ link, an @ person or context, a
  # project, a date or a / command. Tab indents again while a list is open.
  Settings > Writing picks Enter, Tab or Tab or Enter for every list on this
  device. Shift+Enter still ends the line without taking it, and a word
  completion only ever takes Tab, so Enter after a word is still a new line.

## 1.27.0 - 2026-10-30

- Any page can have aliases now, not only people, organisations and areas
  (#207). Write aliases:: on a project, a context, a note or any other page,
  and @, # and [[ find it by that name; a link written by an alias shows the
  full name when you point at it. The Projects and Pages filters search
  aliases too.
- A context's alias is that context. aliases:: pc on @Computer makes @pc,
  typed, captured or picked, the Computer context instead of a new @Pc, and
  the line still links [[c/Computer]]. Giving a context an alias that is
  another context's name offers to merge the two, and never merges it with
  a person or project page of that name.

## 1.26.0 - 2026-10-30

- Trackers of one kind can share a chart (#195). Give water and coffee the
  same chart on their pages, and Trackers shows one Drinks card: both
  stacked by day, each named at its end, "8 together today · 6 💧 · 2 ☕ ·
  8.7 a day on average", and each value with the total when you point at a
  day. Trackers with different units never share one.
- Each tracker has a page of its own, pages/8/Trackers/coffee.md, made when
  you first open it with ⋯ on its card. Its icon, colour, chart and style
  are picked there, and anything you write under them is your notes. A
  shared chart has one style, stacked bar, side-by-side bar or line, so
  changing it on one tracker changes it for all of them. A tracker on its
  own can be a line or bars. When, area, Rename and Stop are on the page
  now, under the name, and the chart is shown at the bottom.

## 1.25.0 - 2026-10-30

- Contexts is easier to read (#206). One button, Sense where I am, in place
  of two look-alike links; the context chip at the top still picks by hand.
  Each card is one line: the context, how much is there, a red "N late"
  when something is overdue, and a chevron; the whole card opens it, so
  "things you can do here" and "Show in Next" are gone, and so is the big
  @ when a context has no icon. A folder's contexts are rows on its card:
  @Home/Kitchen sits under @Home. Actions with no context are a bar at the
  top with a link to the Next board, and the contexts with nothing to do
  are a quiet fold under the cards.

## 1.24.0 - 2026-10-30

- A context shows what you can do in the ones inside it (#205): @home has
  what is at @home/kitchen and at any context its children:: names. Its
  page, Next narrowed to it, its card on Contexts, its count in the sidebar
  and Where am I now? all count them. The Contexts inside chip takes them
  off, everywhere at once, and the choice is kept.
- A new context that looks like one you have is merged into it straight
  away (#203), and renaming a context to a name that is taken merges the
  two. The toast's Undo puts the context back with its links.

## 1.23.0 - 2026-10-30

- A new context starts with a capital (#203): phone is @Phone, home/kitchen
  is @Home/Kitchen. One already there keeps how it is written, whatever case
  you type, so home is the @home you have, not a second @Home.
- A new context that looks like one you have (@Phones beside @phone, @Errnd
  beside @errand, @Kitchen beside @home/kitchen) brings a warning toast with
  Merge into it, which merges the page and moves every link.
- Renaming or nesting a page onto a name that is taken, in any case, offers
  the same Merge instead of only saying it is there already.

## 1.22.1 - 2026-10-30

- A context's page lists the contexts in its folder (#201): home.md says
  children:: [[c/home/kitchen]], [[c/home/bathroom]], and it changes as they
  are put in or taken out. Opening + Put a context inside writes in the ones
  that were there before.
- + Put a context inside has + New context inside @home, so a room that is
  not a context yet is made right there, as many as you like. Renamed into a
  folder with no page, the page for the folder is made.

## 1.22.0 - 2026-10-30

- Daily, weekly, fortnightly, monthly, quarterly and yearly at the end of a
  line make it a repeat (#202), the way every week already did: "Vacuum
  @home weekly" repeats weekly. So does a rule that starts with one, like
  weekly on mon, thu. Only at the end, and never the whole line: a task
  called Weekly stays one.
- A context page has + Put a context inside (#201). It lists every context,
  also one only named on tasks with no page yet, and moves the one picked
  into the folder: @kitchen in @home is @home/kitchen.
- Rename a context or a plain page home/kitchen and it moves into home's
  folder, links and all, the way Logseq does with a namespace. Rename it
  kitchen and it comes back out.

## 1.21.1 - 2026-10-30

- Chores (#201) are only the repeats at @home or in a room inside it, like
  @home/kitchen. A weekly report at the office is not a chore. A new room is
  made inside @home, and the rooms are named without home/.
- Contexts in folders work again. @home/kitchen typed in the box at the top
  is one context, not @home and the words /kitchen, and @kitchen finds
  home/kitchen when it is the only kitchen. New context keeps the folder
  instead of making home-kitchen. A link to a context in a folder names the
  folder: [[c/home/kitchen]].
- A context's children are only other contexts: the ones in its folder, not
  the tasks written on its page. + sub context picks from the contexts, and
  the one picked moves into the folder, links and all. Undo moves it back.

## 1.21.0 - 2026-10-30

- Chores (#201): the home at a glance, in the sidebar once any task repeats.
  How fresh the home is and one bar per room (a room is a context); click a
  room to see only it. Mine or Everyone. Due now, worst first, then Coming up
  this week and Fresh, folded.
- A chore ticked in Chores puts the next one in at once, for whose turn it
  is, with no Again? dialog. Undo in the done toast takes both back.
- + New chore: what, room, how often, how long and the first one, each picked
  from a list. Away until… holds every chore until you are back, and they
  count from that day.
- Points: a point for each 15 minutes of chores done, one for a chore with no
  size. The board shows this week or last week, from done_by:: on the lines.
- Next has a Chores chip to hide the chores while you work.

## 1.20.0 - 2026-10-30

- A big folder reads what the day is planned from first (#181): the last
  week's day pages, active projects, people, contexts and organisations. They
  are on screen as soon as they are in, before the rest. People no longer
  come in last. Waiting for and Someday come next, then done and cancelled
  projects, then older day pages, newest first.
- While the rest of a folder is read, a bar under Pages in the sidebar shows
  how far it has come. Click it to see each file as it comes in, and how many
  of how many are read. It goes once every file is in (#199).

## 1.19.1 - 2026-10-30

- Natural planning (#189): Organise with no ideas no longer shows a table of
  boxes that do nothing and "0 of 0 left". It says there is nothing to sort and
  offers a button back to the brainstorm. A step you skipped no longer gets a
  ✓ in the step list.

## 1.19.0 - 2026-10-30

- A person on a line above counts for the tasks under it (#198), the way a
  project, context or area already does. A WAIT under `[[p/Joe Newmann]]`
  waits on Joe, shows in what he owes and goes in an update to him; a TODO
  under him is something to raise with him. A name on the line itself still
  wins over one above it.

## 1.18.1 - 2026-10-30

- Natural planning (#189): the second purpose question asks “What must this
  project achieve?” instead of the abstract “What would on purpose really
  mean?”. The page says Must achieve:.

## 1.18.0 - 2026-10-30

- Natural planning (#189): plan a project in six steps, one question at a
  time, laid out like the weekly review. Purpose and the rules you play by,
  what wild success looks like and the outcome as a finish line, a
  brainstorm with prompts to draw from (and, after three ideas of your own,
  three from an AI), sorting each idea on the numpad table into up to four
  components or next action, support, later or not needed, the order the
  components go in, a next action for each one that can start (who, where,
  then the verb), and a last check: off your mind, or back up or down.
- Finish writes the page in one change that Undo takes back: outcome::,
  purpose::, with:: and planned::, and the headings Purpose & principles,
  Outcome, Components (### 1. Name, after:: for one that waits), Support,
  Later and Brainstorm. Planning again reads them back in and rewrites only
  them.
- The draft is saved as you go, on this device and in
  _npm_for <project>.md beside the project, so another computer carries on.
  In a shared area somebody else sees who is planning and can take over.
- A new project asks: plan it now, just the outcome, or not now. Don't ask
  again is per area. The weekly review's next-action question has
  ✦ Re-plan it, which puts the project aside until the review is done.
  A project page has ✦ Plan (w n), and once planned, a panel with the
  outcome, purpose, principles, the next actions ready and each component's
  progress. A board card shows its purpose when you point at it.

## 1.17.5 - 2026-10-30

- Projects › Hours, Time on site, By project: a project's name in the week
  table opens the project (#50), in whichever area it is.

## 1.17.4 - 2026-10-30

- A project's Time on site leads with its total (#50): one large figure,
  then the number of visits and who came. The bars carry their own hours in
  the same h and m, every week with time is labelled, the weeks read W37 to
  W44, and this week is marked (now). The This week and last week text and
  the repeated total are gone, since the bars show them.

## 1.17.3 - 2026-10-30

- In Check in, the In/Out times or Hours, whichever you wrote last, is what
  counts (#50). Hours typed after starting on In clear In and Out, and a time
  typed after Hours clears Hours.

## 1.17.2 - 2026-10-30

- Check in is easier after the fact (#50). On an earlier day the In time
  starts empty instead of at the time now, and a time can be just the hour:
  8 is 08:00, 12 is 12:00. A visit you open has + Another time, for a second
  stretch the same day, such as 08-12 and 13-16.

## 1.17.1 - 2026-10-30

- The Timeline is quicker to read (#197). Zoom is one joined bar, and
  Dependencies and Dated only are checkboxes under Show, so it is clear which
  choices undo each other. The line through the chart says Today, the first
  month carries its year, and project names are no longer in capitals and get
  the whole column, with the
  count under them. The colour key sits inside the chart with a ? beside it,
  and grip dots on the ends of a bar replace the long line on how to drag.

## 1.17.0 - 2026-10-30

- The Timeline has a "Dated only" filter (#196). It shows only the projects
  with a task that has a SCHEDULED day or a deadline, and leaves out journals,
  loose pages and projects whose bars come only from the day a task was added.

## 1.16.2 - 2026-10-30

- An empty email, phone, address or web address now asks you to write it
  (#194). It used to offer every email already in the vault to choose from,
  but those belong to other people.

## 1.16.1 - 2026-10-30

- Setting up areas no longer offers a server (#193). Your areas and
  "I have used GroupToDo before" offer a folder or this browser, nothing
  else: a third place to keep files was one too many to choose between.

## 1.16.0 - 2026-10-30

- Areas are clearer to set up, and all their settings sit in one place
  (#193). The welcome screen has a third choice, I have used GroupToDo
  before, for a new web address (the file on disk to GitHub Pages or
  serve.py) or a new computer: each address starts empty in the browser,
  so you pick the folders you already have, one area each. Set up several
  areas now starts from the area you just set up, so it is no longer
  doubled (Personal beside Private). Your areas, once A folder for each
  area, holds each area's folder, name, colour (the dot by its name),
  order and Remove, with New area and Invite below. The area menu's
  Manage areas and Vault & sync both open it. Removing an area forgets it
  here: a folder keeps its files, an area kept only in the browser loses
  its pages, and the dialog says which. Use server is now Keep in
  serve.py's folder, offered only when serve.py was started with --vault
  (or its default folder already exists).

## 1.15.0 - 2026-10-30

- A person's page lists what you are waiting for from them, and their
  agenda (#191). A waiting-for that names two people, "[[p/Juta]] og
  [[p/Ola]] skriver to artikler", was handed to neither, so it showed in
  their Linked References but on nobody's list; it now waits on both of
  them, on their pages, in Ask for an update and in the People counts. The
  list once called Open is GTD's Waiting for, or Next actions for you and
  for somebody in the area, and under it comes Agenda: your own tasks that
  name them, the things to raise next time you talk, shown only when there
  is something on it.

## 1.14.3 - 2026-10-30

- A phone's folder is listed one folder at a time again (#188). Since 1.11.6
  every subfolder was listed at once, and on a phone that came back short:
  whole folders of people were left out, with no error, though the files
  were there. A file that will not open while sixteen are read together
  gets one more try on its own.

## 1.14.2 - 2026-10-30

- Pages in a folder that did not show in the app (#188). On a phone, people
  the app had written into the folder were missing from it, though the
  files were there.
  - A big folder reads people and projects second. Meanwhile the template
    pass filled those empty stand-ins in and stamped them as changed, which
    is where "163 changes could not be kept" came from. It leaves them alone
    now.
  - A second read that stops keeps the stand-ins from being saved over
    their files, and one file that will not open no longer stops the rest.
  - A second look at the folder can no longer lose files from a read under
    way, and a file that would not open is never written over.
  - A link to a page the app has not read opens the file instead of making
    a blank page over it.
  - Vault & sync → More → Check the folder says what the folder holds that
    the app does not, and reads it all again.

## 1.14.1 - 2026-10-30

- An area whose folder the app cannot reach shows a reconnect panel in
  place of its pages (#164). A phone drops the folder's permission each
  time the app is closed, and the area then opened on browser storage: an
  old copy, or next to nothing. A person added just before closing looked
  lost, though it was safe in the folder. Allow access (or Pick the folder)
  brings the pages back with one tap; Not now uses browser storage for the
  session.

## 1.14.0 - 2026-10-30

- A person's page picks the responsibilities they are a stakeholder in
  (#187). Stakeholder in, under Works at, has a pill per responsibility and
  + responsibility to add one; × takes them off. It is written on the
  responsibility's page as stakeholder::, so they show there too. An
  organisation's page has the same line.

## 1.13.3 - 2026-10-30

- A responsibility's values at the top of its page always have a
  stakeholders line (#158), with a pill per stakeholder and + stakeholder to
  add one, the way a person always has a birthday line. Before, stakeholder::
  only showed once it was written by hand, so there was nothing to fill in.

## 1.13.2 - 2026-10-30

- Getting started stays until every step on it is done or crossed off
  (#186). It used to close as soon as your name, folder and first task
  were done, and took the optional steps with it, so ticking one off could
  make the whole strip vanish. The count now covers every step shown, and
  a note says when it is done. ✕ still hides it for good.

## 1.13.1 - 2026-10-29

- The tour's "Tick off what you have done" prompt opens with every box
  empty, and "Tick these off" waits until you tick one (#184). Going
  somewhere is not the same as being done with it.

## 1.13.0 - 2026-10-29

- Sense where I am knows work hours (#183). Set the days, from and to,
  and the context you are in then, like weekdays 08:00-16:00 is @office.
  A saved place and being out and about still come first; work hours come
  before the device's usual context. Each device has its own, so the PC
  can say @office while the phone says nothing. A shift past midnight
  counts as the day it began.

## 1.12.0 - 2026-10-29

- Sense where I am (#183). GroupToDo guesses your context, so Next shows
  what fits. Press g l, or Sense it on Contexts or in the context picker.
  The first time it asks what this device is, where you usually are on it
  (a PC: @computer, a phone: @home) and where you are out and about
  (@errand). Stand somewhere and press Save this spot to tie it to a
  context. A saved place wins; a phone off wifi, or far from every place,
  is out and about. A web page cannot read the wifi's name, so a saved
  place does that job. When GroupToDo opens it offers the context it
  senses, or switches by itself if you say so. Places stay on this device.

## 1.11.7 - 2026-10-29

- The hint on Next says what to do (#182): pick a context (where you are or
  what you have), and GroupTodo shows the actions that fit.

## 1.11.6 - 2026-10-29

- A big folder opens fast (#181). Files are read 16 at a time instead of one
  by one. The first read is what the day needs: today's journal and the
  three days before, the settings, lists and horizons. Projects, people,
  contexts and organisations come in by file name only, and are read in
  full behind your back. Until then nothing is written over their files,
  and a vault file sync or export waits for the whole folder.

## 1.11.5 - 2026-10-29

- Trackers on a phone (#180). Each tracker on the day has one ⋯ that shows
  on a touch screen too, with When it comes round, Rename, Move to another
  area, Remove from this day and Stop tracking. The bare ✕ is gone: it could
  not be seen on a phone and was tapped by mistake. Removing one from the
  day always offers Undo, also when a template puts it on new days. On a
  narrow screen last time's value goes on its own line under the boxes
  instead of showing through the box you type today's in.

## 1.11.4 - 2026-10-29

- Phones that open folders (#179). Chrome on Android has done so since
  version 132, so the help, README and Vault & sync stop saying phones
  cannot. The phone's Send button and its reminders now show on a phone
  whose area has no folder and no linked vault file; they had vanished on
  Chrome 132, even for a phone that still needs the vault file. A phone on
  a folder is not asked to move a file at the start or end of the workday.

## 1.11.3 - 2026-10-29

- The app is on GitHub Pages (#178), at
  https://kennethaar.github.io/GroupTodo/, so it opens and installs from a
  link with no download and no serve.py. Every push to main publishes it.

## 1.11.2 - 2026-10-29

- Prices on a project read right (#176). A sum is written the way its
  currency is at home, DKK 15.000 and USD 15,000, not with the browser's
  language, which gave a narrow space. A minus or brackets make a price
  negative, DKK -15000 or DKK (15000), so a refund takes off the total. The
  Cost heading on a project now says spent / planned instead of repeating
  the spent sum, and a new help topic, Prices and cost, explains both.

## 1.11.1 - 2026-10-29

- The line menu scrolls on a phone (#175). With the on-screen keyboard up
  it ran on under the keyboard, so its lower rows could not be reached. It
  now stops above the keyboard and the toolbar and scrolls inside, and a
  swipe in it no longer scrolls the page behind.

## 1.11.0 - 2026-10-29

- Help is now short topics with contents and search (#171). Search knows
  everyday words, so "delegate" finds Waiting for and "recurring" finds
  repeats. There is a topic for every view and sub-view, in sidebar order,
  plus topics on writing a line, storage, keys and what's new. Each topic is
  one screen: what it is, the steps, the keys, a picture of the screen, and a
  More fold. Back and forward move between topics, and `[[go/help-<topic>]]`
  links to one.
- ? explains the page you are on (#171). It opens This page at the right:
  what the page is for, what you can do, what you see, and where to read
  more. It follows you as you change view. Read beside opens any topic there.
- Show me (s, or the button in This page) puts numbers on the screen that
  match the legend (#171). Click a number, or the thing itself, to hear what
  it is. Esc turns it off.
- A one-line note on each screen the first time you open it, on this device
  (#171). Settings › Help turns them off. The line-menu and folding choices
  that sat in the old help panel moved there too. An ⓘ beside the Sort menu
  says what urgency is.

## 1.10.3 - 2026-10-29

- The regression battery runs in a Claude Code cloud session (#173). With no
  Edge or Chrome installed it uses the Chromium that Playwright installed, and
  as root it starts the browser without its sandbox, which Chromium needs there.

## 1.10.2 - 2026-10-29

- The regression battery starts its browser as a desktop with a mouse (#160).
  A headless browser with no mouse plugged in reads as a touch screen, where
  `+ tracker` is always shown, so the test that it waits for the pointer
  failed on such machines although the app was right.

## 1.10.1 - 2026-10-29

- On a phone, Enter brings the new line to the middle of what the keyboard
  and the line toolbar leave visible (#172), instead of leaving it at the
  bottom edge or under the keyboard. While you write there is room under the
  page, so the last line can come up to the middle too.

## 1.10.0 - 2026-10-29

- A photo from the line toolbar is shrunk before it is kept (#170): at most
  1600 px on its longer side, as a JPEG, a few hundred KB instead of several
  MB. A picture already small, or one the browser cannot draw, is kept as it
  came.
- The vault file carries the pictures the pages link to (#170), base64 below
  the pages, so a photo taken on a phone shows on the computer too. From a
  phone it holds every picture; from a computer only the last month's.
  Opening or syncing a vault file keeps the pictures this device lacks.

## 1.9.0 - 2026-10-29

- The line toolbar keeps your place (#170): after moving, indenting or
  changing a line, the page no longer jumps to the top. The line stays where
  it was on the screen and the caret stays in it, so a phone keeps its
  keyboard up.
- The line toolbar can add a picture (#170): Photo opens the camera on a
  phone, Image picks one or more pictures already taken. They are saved in
  assets/, as a dropped file is, and linked in the line.

## 1.8.0 - 2026-10-29

- While you write a line, a toolbar sits at the foot of the screen (#170):
  move the line up or down, outdent or indent it, and make it a task (or back
  to a note), a zettel, a project or a responsibility. It does what the keys
  do, for a phone that has no Tab or Alt, and rides above the on-screen
  keyboard. Pressing a button keeps the caret in the line.

## 1.7.3 - 2026-10-29

- Linked References no longer squeeze a line to one word wide on a phone
  (#169). The page a link sits on is a quiet eyebrow over its lines, which
  get the card's whole width on any screen.

## 1.7.2 - 2026-10-29

- On a phone the top bar no longer squeezes the Add a task field to a sliver
  or clips the meeting's time (#168). The first row is the menu, the capture
  field, search, help and areas; the meeting on now and your @context get a
  row of their own under it, in full, and only when there is one.

## 1.7.1 - 2026-10-29

- On a project card the next action has the lightning bolt and the
  organisations the office building, the same as in the sidebar (#167).

## 1.7.0 - 2026-10-29

- A project card in the Projects list reads in one glance (#167). The name
  comes first; under it one row with the responsibility and "4 open • 55
  done", and the progress bar right under that row with its percentage. What
  is set on the project is a line each: 🏢 organisations, ⚡ the next action,
  ✓ done when, 📅 Due and the date. The people are the faces at the foot,
  beside a View tasks button, no longer a clipped list of names. Nothing is
  said twice: the area and the organisations were a chip and a field both.
  The fields still to fill in, and the urgency score, show on hover or focus.

## 1.6.0 - 2026-10-29

- The Projects list fits a phone (#166). Search, a Filter button and a Sort
  button share one row, the search with a magnifier; area and organisation,
  and the order, open in a sheet from the bottom, and the Filter button says
  how many are on. The statuses are one row that scrolls sideways. The view
  is a "List ▾" dropdown beside the title, on every screen that has one. New
  project is a round button at the bottom right, the look-alikes a tinted
  banner you can put away until their number changes, and the subtitle is
  gone. A wide screen keeps its chips and dropdowns, now with the magnifier.
- A stray "null" no longer shows above the projects list (#166).

## 1.5.0 - 2026-10-29

- Ask for an update can leave the projects out (#161): "Name the projects
  in what they get", on as before, and remembered. Off, the email, the
  plain text and the sheet name no project, only the lines.
- Personalize text is the text of the email too (#162). The Update note and
  the Inform note have Email: parts, in the email's own words, and the email
  reads them; the other parts stay the plain text's. A note made before
  gets the Email: parts the next time you edit it.
- "Powered by GroupToDo" in the email is in English in every language
  (#163).
- An area kept in a folder that opens without it says so (#164). When the
  browser no longer has the folder at all, it asks you to pick it again,
  at start and when you switch to the area, and the sync status reads
  "folder not connected" rather than looking empty. Picking the same folder
  again is a reconnect: no more "Bring the pages along?" naming one folder
  twice.

## 1.4.1 - 2026-10-29

- The Journal's tabs, finished by the design principles (#160). Due Today &
  Late always shows open beside done, with its bar, "3 open · 0 done · 1
  late", not a bare red 3 until the first thing is done; late is the one
  word in colour. Next 7 Days and @context say "2 open", and an empty list
  shows no 0. A day with no trackers says "Nothing tracked yet." and its
  + tracker waits until you point at it, like the other upkeep. Calendars ·
  add a link, Edit Markdown, the pin and + tracker are faded rather than
  hidden while they wait, so Tab lands on them and shows them.

## 1.4.0 - 2026-10-29

- The Journal is about doing (#160), by the design principles now in
  CLAUDE.md. A row under Due today & late, Next 7 days or @context reads in
  the order you act: the project as a quiet line above, which is the
  project's pill again when you point at it, then the state, the context
  and the words, with the row's ⋯ at the end of them. A context written
  inside the sentence stays where it is. Dates say what they are, "Due
  yesterday", and under Due today a row due today with no time shows no
  date. The Due tab shows a bar and "2 open · 1 done · 1 late", and the
  list ends in "1 done today", which opens to those rows. Trackers shows no
  0. Calendars · add a link (with no calendar linked), Edit Markdown, the
  pin and another + tracker wait until you point at them or tab to them,
  and are always shown on a touch screen.
- On the day page in the Journal, a task's context at the end of the line
  is drawn in front of its words, as a pill; the file keeps it where it
  was. Each line's ⋯ is shown. Each journal keeps its coloured area badge,
  and its title is just Journal.

## 1.3.1 - 2026-10-29

- The update mail (#159): a task linking an email ([[m/...]]) now shows the
  email's subject without the m/, and a question with the person's name taken
  out no longer reads "svar fra om ...": the fra goes with the name.

## 1.3.0 - 2026-10-29

- The update mail (#159), for Send an update and Ask for an update alike.
  Write the email, then Copy and open email: the mail goes on the clipboard
  as formatted text and a new mail opens with To and Subject filled in and a
  line saying where to paste, above your own signature. Each line is
  numbered, with its status and your word on it, and links that open a short
  reply to you: Ask about this, ✓ Mark as done, Write about this, Answer
  this, and ✓ Got it, thanks for the whole mail. A reply typed by hand works
  the same way, "1 done" or "2: next week". Paste a reply reads both, stamps
  `acknowledged::` for Got it, closes only what you asked about, and asks
  which task words with no number are about. Built to survive a paste into
  Outlook and Gmail, dark mode included. Copy text, Plain-text mail and the
  sheet are still there. Mockup in docs/update-mail-mockup.html.

## 1.2.0 - 2026-10-29

- Stakeholders on responsibilities (#158): `stakeholder::` on a
  responsibility's page, people or organisations, picked with + stakeholder.
  Send {name} an update then has a summary of each project under the
  responsibilities they follow: status, next action, done since they were last
  told, late and waiting. Sending stamps `told::` and logs the update under
  Updates sent on the responsibility's page. Their page says what they follow
  and how often they want to hear (`update_every::`, monthly unless set);
  when that has passed, a nudge, Waiting for and the weekly review say so.
  Notify on a finished project offers them too. An organisation stakeholder is
  not a client of the projects.

## 1.1.0 - 2026-10-29

- Send an update (#153): the check-in sheet the other way round, for your own
  tasks somebody is waiting to hear about. `/inform` on a line, Alt+U, the
  line menu, the side panel, or Send … an update on a person's or
  organisation's page. Each line goes with a status and a comment, in the mail
  or as a read-only sheet. Sent lines get `informed::`, a "Told …" line in
  their chat, and a changed status can go to the task. Waiting for shows
  "told Nd ago" beside "asked Nd ago". Wording in Settings → Inform note.

## 1.0.0 - 2026-10-29

- Version numbers: shown beside GroupToDo, top left.
- A regression battery: `node tests/run.mjs` (or double-click `tests/run.cmd`).
