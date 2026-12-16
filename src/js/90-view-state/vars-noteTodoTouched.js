const noteTodoTouched = () => { state.lastTodoTouch = Date.now(); };

/* ============================================================
   95_SHELL -- the sidebar, the top bar and what lives in them
   The sidebar is places, the top bar is the things you do from anywhere:
   capture, search, help, and which spaces are on screen. Nothing in either
   is about the screen you happen to be on.
   ============================================================ */

/* ---------- the views, and the readings each one has ----------
   A view opens at the reading last picked for it with its switch or a v key,
   and at its first before one has been. A link that goes to one reading
   (a review step, a mind map focus) does not change which. */
const SUBS = {
  next:     [["list", "List"], ["board", "Board"], ["agenda", "Agenda"], ["calendar", "Month"]],
  waiting:  [["list", "List"], ["board", "Board"]],
  projects: [["list", "List"], ["board", "Board"], ["timeline", "Timeline"], ["report", "Report"], ["hours", "Hours"]],
  people:   [["list", "List"], ["cards", "Cards"], ["board", "Board"]],
  orgs:     [["list", "List"], ["board", "Board"]],
  contexts: [["cards", "List contexts"], ["sort", "Sort contexts"]],
  pages:   [["list", "List"], ["tree", "Tree"], ["board", "Board"], ["mindmap", "Mind map"], ["graph", "Graph"]],
  book:     [["chapters", "Chapters"], ["read", "Read"], ["plot", "Plot"], ["timeline", "Timeline"], ["cast", "Cast"], ["relations", "Relations"], ["revise", "Revise"]],
  // In the order of the steps they are done in: clarify, then actions, then projects.
  /* The review is one guided path (#508): no tabs. These are its screens:
     the start page, a step's own screen, the card decks and the finish. */
  review:   [["steps", "Steps"], ["days", "Clarify"], ["actions", "Actions"], ["projects", "Projects"], ["reflect", "Reflect"],
             ["step", "Step"], ["finish", "Finish"]],
};
const subOk = (view, sub) => !!(SUBS[view] || []).find(s => s[0] === sub);
const defaultSub = view => {
  if (!SUBS[view]) return null;
  // The review always opens on its start page: a screen picked once with the old tabs is not where you are now (#508).
  if (view === "review") return "steps";
  const kept = PREF.get("sub." + view);
  return subOk(view, kept) ? kept : SUBS[view][0][0];
};
const pickSub = (view, sub) => { PREF.set("sub." + view, sub); go(view, {sub}); };
const subNow = () => subOk(state.view, state.sub) ? state.sub : defaultSub(state.view);

/* ---------- the sidebar ---------- */
/* One picture per kind of thing, the same in the sidebar and in the line menu.
   Every value is a monochrome SVG path for svgIcon() (vars-UI_ICON.js), except
   "@", which is already plain text and already inherits the button's colour. */
const ICON = {
  projects: ICON_FLAG,
  next:     ICON_BOLT,
  orgs:     ICON_ORG,
  people:   ICON_PERSON,
  pages:    ICON_PAGE,
  horizons: ICON_HORIZON,
};
/* #494 what to do first, each with its count; after the line what you look
   up, all one size and no counts (they are not exceptions); an item that
   shows only sometimes sits last in its group, so nothing below it jumps
   when it comes (P19). No GTD stage headings: not a To Do user's words. */
const NAV_ITEMS = [
  {id: "today",    icon: ICON_SUN, label: "Journal"},
  {id: "next",     icon: ICON.next, label: "Next"},
  {id: "waiting",  icon: ICON_HOURGLASS, label: "Waiting for"},
  {id: "projects", icon: ICON.projects, label: "Projects"},
  /* #450 the review of Projects, one click away; hidden, Projects stands for it.
     Only once it is due, or more than 30 actions wait to be sorted; then until
     a review is done (reviewInNav). */
  {id: "review",   icon: ICON_DATE, label: "Weekly review", when: () => reviewInNav()},
  // Once any task repeats: the home's chores, room by room.
  {id: "chores",   icon: ICON_REPEAT, label: "Chores", when: () => allChores().length > 0 || asNeededChores().length > 0},
  // Talking to yourself is not a feature: Chat waits for somebody else to be
  // in one of your spaces, and stays once there are threads.
  {id: "chat",     icon: ICON_CHAT, label: "Chat", when: () => anySpaceShared() || allThreads().length > 0},
  "sep",
  {id: "people",   icon: ICON.people, label: "People", small: true, look: true},
  {id: "orgs",     icon: ICON.orgs, label: "Organisations", small: true, look: true},
  {id: "pages",    icon: ICON.pages, label: "Pages", small: true, look: true},
  // Routines, checklists and templates: things you use, so not in Settings (#397).
  // The weekly review is a routine itself, so this is never empty.
  {id: "routines", icon: ICON_CHECKLIST, label: "Routines", small: true, look: true},
  // Your areas are Horizon 2, so there is always something here to look at.
  {id: "horizons", icon: ICON.horizons, label: "Horizons", small: true, look: true},
  // Only in an area with a book (#240, #255).
  {id: "book",     icon: ICON_PENCIL, label: "Book", small: true, look: true, when: () => hasBook()},
  // Only once a day page has a tracker line on it.
  {id: "trackers", icon: ICON_TRENDUP, label: "Trackers", small: true, look: true, when: () => trackerList().length > 0},
  // The pages you pinned, from the ⋯ beside a page's title. See navPins().
  "pins",
  "grow",
  // All setup, in one place (#397).
  {id: "checklists", icon: ICON_GEAR, label: "Settings", small: true},
  // Not a view: a countdown you start from the sidebar. See timerNavItem().
  {id: "timer",    icon: ICON_STOPWATCH, label: "Timer", small: true},
];

/* ---------- the sidebar, as a page ----------
   pages/8/sidebar.md says what the sidebar holds and in what order, so an
   area can be shaped for what it is used for (#238). One line per item, top to
   bottom, by its name; --- between the three groups (the pins come after the
   second, the last group sits at the foot). hide:: names the items left out.
   Without the page the sidebar is NAV_ITEMS. An item the page does not name --
   one a later version added -- still shows, next to where it sits by default.
   Settings cannot be hidden: it is the way back. */
const SIDEBAR_PATH = join(DIRS.lists, "sidebar.md");
const NAV_SEP = "---";
const NAV_KEEP = "checklists";
const navEntries = () => NAV_ITEMS.filter(it => it && it.id);
const navEntry = id => navEntries().find(it => it.id === id);
