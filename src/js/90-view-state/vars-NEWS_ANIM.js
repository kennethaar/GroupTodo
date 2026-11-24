/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_HOLD = 2500;
const NEWS_ANIM = {
  "2.8.0#501": `
    cap | Follow up
    say | The late waiting-fors, one at a time.
    + pg col
    + a chip > pg | 16 days · Quote from Bob · What now?
    + b chip > pg | Nudge Bob 1   Got it 2   Still fine · a week 3
    w 1000
    p b
    t a | 9 days · Plans from Mia · What now?
    say | Nudge, got it, or look again next week.
    w 1500`,
  "2.8.0#500": `
    cap | I am at
    say | One tap shows only what you can do there.
    + pg col
    + a chip > pg | I am at: @phone  @computer  @errands
    + b ln > pg | ○ Call Bob about the tiles
    + c ln > pg | ○ Draft the homepage copy
    w 900
    p a
    - c
    say | Tap again for everything. Agenda lists what has a day.
    w 1500`,
  "2.8.0#508": `
    cap | The weekly review, one step at a time
    say | A rail of every step, and the one you are on.
    + pg col
    + a ln > pg | ✓ Inbox   ✓ Next actions   ▸ Projects
    + b chip > pg | Step 9 of 14 · about 10 min left
    + c chip > pg | Done, next step ▸
    w 1000
    p c
    t b | Step 10 of 14 · about 8 min left
    say | Skip is free; the card decks are one click away.
    w 1500`,
  "2.8.0#510": `
    cap | Reports
    say | The answer first, then the details.
    + pg col
    + a chip > pg | Done · Time · Plan
    + b ln > pg | This week: 12 done in 4 projects · 6 h 20 m clocked
    w 1200
    say | Done, the hours and the timeline, in one place.
    w 1500`,
  "2.7.0#498": `
    cap | Coming from Microsoft To Do?
    say | Paste a list, or a CSV from Outlook Tasks.
    + pg col
    + a chip > pg | Groceries · 12 tasks · A list
    + b chip > pg | Holiday plans · 5 tasks · A project
    + c chip > pg | Bring in 17 tasks
    w 1000
    p c
    - a
    - b
    t c | Brought in 17 tasks in 2 lists. Your To Do is unchanged.
    say | They land on Today, with your lists in the sidebar.
    w 1500`,
  "2.6.0#497": `
    cap | Your toolkit
    say | Turn on more when you want it.
    + pg col
    + a chip > pg | 1 Lists · Always on
    + b chip > pg | 2 Organise · Turn on
    + c chip > pg | 3 Outline · Turn on
    + d chip > pg | 4 Present · Turn on
    w 900
    p d
    t d | 4 Present · On
    say | Each level on its own: Lists and Present, no GTD, works too.
    w 1500`,
  "2.5.0#496": `
    cap | A calmer sidebar
    say | Today and Next first, then your Lists.
    + pg col
    + a ln > pg | ☀ Today
    + b ln > pg | ⚡ Next
    + h ln > pg | LISTS
    + c ln > pg | ≡ Kitchen renovation
    + d ln > pg | + New list
    w 900
    + e ln > pg | ⌛ Waiting for
    + f chip > pg | Here because you are waiting on someone.  Got it
    say | A place comes when it has something, and says why.
    w 1500`,
  "2.4.0#495": `
    cap | Needs you
    say | Today starts with what needs you.
    + pg col
    + h ln > pg | NEEDS YOU · 3
    + a chip > pg | Late 2 days · Return the drill   Done
    + b chip > pg | Waiting 9 days · Quote from Bob   Ask Bob
    + c chip > pg | Review due · Weekly review   Start review
    w 1200
    p a
    - a
    say | Deal with one and it goes. On a calm day, no band.
    w 1500`,
  "2.0.0#494": `
    cap | Add where you are
    say | Every list starts with Add a task.
    + pg col
    + r chip > pg | +  Add a task · Kitchen renovation
    + t1 ln > pg | ○ Measure the floor
    w 900
    p r
    t r | +
    ty r | Order the tiles fri
    w 600
    t r | +  Add a task · Kitchen renovation
    + t2 ln > pg | ○ Order the tiles · Fri
    say | It lands in the list you look at.
    w 1500`,
  "1.218.0#373": `
    cap | Paste a reply anywhere
    say | Paste their reply on any line.
    + pg col
    + t ln > pg | 1 done · 2: delivered by Friday
    w 900
    say | A note names the tasks and what would change.
    + c chip > pg | Update from Lars: Done · Due Fri · note added   Apply | Keep as text
    w 1200
    p c
    say | Apply makes the changes. Undo takes them back.
    w 1500`,
  "1.217.0#458": `
    cap | Bring your notes from another app
    say | Start your own, and the first Journal asks.
    + pg col
    + t ln > pg | Coming from another app?
    + c chip > pg | Obsidian · Dynalist · Logseq · WorkFlowy
    w 1200
    say | Pick your app for its steps and the importer.
    p c
    + d ln > pg | Download the importer
    w 1500`,
  "1.216.0#484": `
    cap | Learn Present by presenting
    say | Present's help is four short topics now.
    + pg col
    + t ln > pg | Present a page · Layouts · Notes · Presenter
    w 900
    say | Open the Present tutorial makes a page to present.
    + c chip > pg | Open the Present tutorial
    w 1200
    p c
    + u ln > pg | (pyramid) What makes a regular
    w 1500`,
  "1.215.0#492": `
    cap | Go on where you left off
    say | The Journal opens as always.
    + pg col
    + t ln > pg | Journal · Mon 23 Nov
    w 900
    say | On top: Continue, from any of your devices.
    + c chip > pg | ▸ Continue: Kitchen renovation (Windows, 14:02)
    w 1200
    p c
    w 1500`,
  "1.214.0#485": `
    cap | Hold Alt for the time and your camera
    say | Hold Alt on a slide: the time shows top-left.
    + pg col
    + t chip > pg | ⏱ 12:34
    + c chip > pg | ◉ Camera off
    w 1200
    say | One click turns your camera on or off.
    p c
    w 1500`,
  "1.213.0#491": `
    cap | A picture as a bullet
    say | A line with only a picture comes in its turn, like any bullet.
    + pg col
    + t ln > pg | About us
    + a ln > pg | ▢ picture
    s a | opacity:.2
    w 1200
    s a | opacity:1
    w 1200
    say | It stays bright when the next line comes.
    + b ln > pg | • Founded in 1946
    w 1500`,
};
