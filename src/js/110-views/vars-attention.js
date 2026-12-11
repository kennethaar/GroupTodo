/* ============================================================
   WEEKLY REVIEW -- a handful of steps, and what is worth a look
   ============================================================ */
const attention = () => memo("attention", () => computeNudges().filter(n => n.id !== "clean"));

/* ---------- the steps, kept as a routine ----------
   The weekly review is a list you run every week, so it lives where routines
   live: pages/8/Weekly review.md, in Settings, where you can reword a
   step, drop one, or add your own. Until somebody edits it the app uses the
   list below, so nothing is written into a shared folder just for looking.

   The page reads as an outline: a top line is a section (CLEAR, CURRENT,
   CREATIVE), the lines under it are the steps, and the first line under a step
   says what it means. A [[go/...]] link in a step is a door to the part of the
   app that step is done in. */
const REVIEW_LIST_PATH = join(DIRS.lists, "Weekly review.md");
const REFLECT_STEP = ["Reflect: toward and away from your intentions [[go/reflect]]",
  "Look back on the week's events and feelings. Which moved you toward what you want, and which away?"];
// Once a month, in the first review of the month (reviewMonthly): Allen looks at the higher horizons less often.
const HORIZONS_STEP = ["Higher horizons [[go/horizons]]", "Once a month: areas, goals, vision and purpose."];
/* David Allen's weekly review checklist, in his order (#508). Get clear:
   loose papers, the inboxes to zero, then your head, which the first two
   have jogged; then everything collected is clarified to zero. Get current:
   the action lists, the calendar back, then ahead, waiting for, the
   projects, the checklists. Get creative: someday/maybe and on hold, then
   new ideas. Higher horizons come once a month (reviewMonthly); Reflect only
   with something to reflect on. No celebration: the finish screen says what
   got done (P24). */
const REVIEW_STEPS = [
  ["CLEAR", [
    // A third item: the step's substeps, a checklist under its note (#539).
    ["Collect loose papers", "Gather them in one place. Don't decide yet.",
     ["Inbox tray", "Notebook or paper journal", "Wallet and pockets", "Bag", "Desk and car"]],
    ["Empty your inboxes", "Bring each one to zero: move what matters to the Journal.",
     ["Email", "Texts and chat apps", "Voice messages", "Downloads and desktop", "Screenshots on the phone"]],
    ["Empty your head [[go/today]]", "What is still on your mind? One thing per line. Don't sort yet."],
    ["Clarify to zero [[go/days]]",
     "Each Journal line of the last two weeks, one at a time: a to do, a waiting for, a project, an idea for later, or a note."],
  ]],
  ["CURRENT", [
    ["Review next actions [[go/actions]]", "Done? Still yours? Then: what do you do, and where?"],
    ["Look back: last 2 weeks [[go/weeks]]", "Anything from these days that still needs doing?"],
    ["Look ahead: next 4 weeks [[go/agenda]]", "What needs preparing, booking or asking for?"],
    ["Chase waiting for [[go/waiting]]", "Got it? Mark it. Waited too long? Ask now."],
    ["Review projects [[go/solitaire]]", "For each: still on, what done looks like, and what is next?"],
    ["Run your checklists [[go/checklists]]", "Go through the routines and checklists that are due."],
  ]],
  ["CREATIVE", [
    ["Someday/Maybe and on hold [[go/duel]] [[go/holdduel]]", "Is it time to start any of these?"],
    ["New ideas [[go/capture]]", "Anything new you want to start, try or change? Write it down."],
    HORIZONS_STEP,
    REFLECT_STEP,
  ]],
];
/* The built-in list before #508, word for word. A vault that wrote it out
   unchanged (Edit the steps, + Add a substep) follows the new one. */
const PREV_REVIEW_STEPS = [
  ["CLEAR", [
    /* Empty your head first, onto today's page; Clarify last, so it sorts
       that and everything the other steps turned up. */
    ["Mind dump [[go/today]]", "Write down all uncaptured thoughts, ideas, and open loops."],
    // A third item: the step's substeps, a checklist under its note (#539).
    ["Papers", "Process all loose physical papers and notes to zero.",
     ["Inbox tray", "Notebook or paper journal", "Wallet and pockets", "Bag", "Desk and car"]],
    ["Phone messages", "Clear voice messages, texts, and communication apps.", ["Voice messages", "Texts", "Chat apps"]],
    ["Downloads folder", "Organize or delete all downloaded files.",
     ["Downloads on the computer", "Desktop", "Downloads on the phone", "Screenshots"]],
    ["Clarify: what on your day pages is a to do? [[go/days]]",
     "Each loose line of the last two weeks, one at a time: a to do, a waiting-for, a project, an idea for later, or a note."],
  ]],
  ["CURRENT", [
    ["Next actions: still yours, a verb, a context, a home [[go/actions]]",
     "Go through your next actions one card at a time: done, waiting or later, what you physically do, where, and which project."],
    ["Calendar two weeks back and four weeks forward [[go/weeks]] [[go/agenda]]",
     "Review the past two weeks for loose ends and preview the upcoming four weeks."],
    ["Context and send reminders of waiting-for [[go/context]] [[go/waiting]]",
     "Check next-action context lists and follow up on waiting-for items."],
    ["Projects next action? Move to Someday/Maybe or Done [[go/solitaire]]",
     "Ensure each project has an active next action, or archive it to Someday or Maybe or Done."],
    ["Routines and checklists [[go/checklists]]", "Review recurring checklists and standard operating procedures."],
  ]],
  ["CREATIVE", [
    ["Check Someday/Maybe to Projects? [[go/duel]] [[go/someday]]",
     "Review Someday or Maybe lists to decide if any should become active projects."],
    ["Projects on hold with no date: pick one up? [[go/holdduel]]",
     "Weigh the projects on hold without a date two at a time, and take one off hold if it is time."],
    ["Horizons of focus [[go/horizons]]", "Review your higher-level commitments and goals."],
    REFLECT_STEP,
    ["Celebrate! [[go/report]]", "Acknowledge your weekly progress and completed work."],
  ]],
];
/* The five lines every vault was started with before the list followed the
   three parts. A list still word for word that one is read as the built-in
   list; one somebody has changed is theirs and is read as it is. */
const OLD_STARTER_STEPS = ["Empty the inbox", "Review every project for a next action",
  "Chase anything waiting on someone else", "Scan the calendar two weeks out", "Reread someday/maybe"];
