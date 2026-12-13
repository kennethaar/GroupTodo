/* ============================================================
   Getting started (#540): one job per page, each ticked by doing it, then
   the four outline rules, each shown on the page where it applies. No locks,
   no celebrations (P24). In this device's preferences:
     gs        "1" on; "0" done, or never wanted (coming back, a folder
               already onboarded, #356 #457)
     gs.<k>    "1" done
     gs.import "1" brought in, "x" nothing to bring (optional, not counted)
     gs.install "1" installed or opened, "x" not now (the same, #568)
     gs.rc.<k> "1" that rule's card closed with Got it
   ============================================================ */
const GS_JOBS = [
  {k: "journal", view: "today", label: "Write a line and press Enter", page: "Journal"},
  {k: "next", view: "next", label: "Tick an action off", page: "Next"},
  {k: "waiting", view: "waiting", label: "Chase one: ask for an update", page: "Waiting for"},
  {k: "projects", view: "projects", label: "Give a project its next action", page: "Projects"},
  {k: "people", view: "people", label: "Open a person", page: "People"},
  {k: "routines", view: "routines", label: "Run a routine", page: "Routines"},
];
// n: the rule's place in OUTLINE_LESSON.rules, and in its drawings.
const GS_RULES = [
  {k: "tab", view: "today", n: 0, how: "Press Tab on a line in the Journal"},
  {k: "inherit", view: "projects", n: 1, how: "Watch it on Projects"},
  {k: "gather", view: "projects", n: 2, how: "Watch it on Projects"},
  {k: "deep", view: "next", n: 3, how: "Watch it on Next"},
];
const gsOn = () => PREF.get("gs", "") === "1";
const gsDone = k => PREF.get("gs." + k, "") === "1";
let GS_OPEN = false;     // the checklist is open in the sidebar
let GS_FORCE = null;     // a rule asked for with Show, on its page whether its job is done or not
let GS_CARD = null;      // the rule card on screen, kept across redraws so its drawing plays on
