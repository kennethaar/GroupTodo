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
  // #500 Agenda is the dated reading; the month grid waits under ⋯ as Month.
  next:     [["list", "List"], ["board", "Board"], ["agenda", "Agenda"], ["calendar", "Month"]],
  waiting:  [["list", "List"], ["board", "Board"]],
  /* #510 Reports holds Done, Time and Plan; timeline, report and hours stay
     as ways in (links, keys) and open Reports on that tab. */
  projects: [["list", "List"], ["board", "Board"], ["reports", "Reports"], ["timeline", "Timeline"], ["report", "Report"], ["hours", "Hours"]],
  // #509 Organisations is a reading of People: one place for who.
  people:   [["list", "People"], ["orgs", "Organisations"], ["cards", "Cards"], ["board", "Board"]],
  orgs:     [["list", "List"], ["board", "Board"]],
  contexts: [["cards", "List contexts"], ["sort", "Sort contexts"]],
  // #504 the things that come back, in one place.
  routines: [["checklists", "Checklists"], ["chores", "Chores"], ["trackers", "Trackers"]],
  // #505 List and Tree; the board and the maps under ⋯.
  pages:   [["list", "List"], ["tree", "Tree"], ["board", "Board"], ["mindmap", "Mind map"], ["graph", "Graph"]],
  book:     [["chapters", "Chapters"], ["read", "Read"], ["plot", "Plot"], ["timeline", "Timeline"], ["cast", "Cast"], ["relations", "Relations"], ["revise", "Revise"]],
  // In the order of the steps they are done in: clarify, then actions, then projects.
  review:   [["steps", "Steps"], ["days", "Clarify"], ["actions", "Actions"], ["projects", "Projects"], ["reflect", "Reflect"]],
};
const subOk = (view, sub) => !!(SUBS[view] || []).find(s => s[0] === sub);
const defaultSub = view => {
  if (!SUBS[view]) return null;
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
const NAV_ITEMS = [
  /* #496 shaped like To Do: Today and Next on top, the Lists, then More. A
     place with when: shows the first time it has something in it, says why
     (why:), and stays from then on (navShows). more: waits under More. Journal
     was its name before: a sidebar page that says Journal still means it. */
  {id: "today",    icon: ICON_SUN, label: "Today", was: ["Journal"]},
  {id: "next",     icon: ICON.next, label: "Next"},
  {id: "waiting",  icon: ICON_HOURGLASS, label: "Waiting for", when: () => waitingRows().length > 0,
    why: "Here because you are waiting on someone."},
  // Talking to yourself is not a feature: Chat waits for somebody else to be
  // in one of your spaces, and stays once there are threads.
  {id: "chat",     icon: ICON_CHAT, label: "Chat", when: () => anySpaceShared() || allThreads().length > 0,
    why: "Here because you share an area."},
  // #395 the GTD lists the notes sort themselves into come first, as the
  // README teaches them; tools and reference wait below the line.
  {id: "projects", icon: ICON.projects, label: "Projects", when: () => visibleProjects("1").length >= 2,
    why: "Here because you have more than one project."},
  /* #450 the review of Projects, one click away; hidden, Projects stands for it.
     Only once it is due, or more than 30 actions wait to be sorted; then until
     a review is done (reviewInNav). */
  {id: "review",   icon: ICON_DATE, label: "Weekly review", passing: true, when: () => reviewInNav()},
  {id: "people",   icon: ICON.people, label: "People", absorbs: ["Organisations"], when: () => dirPagesInVisible("person").some(x => personName(x.path) !== whoAmI()),
    why: "Here because you added a person."},
  // Once any task repeats: the home's chores, room by room.
  {id: "chores",   icon: ICON_REPEAT, label: "Chores", more: true, when: () => allChores().length > 0 || asNeededChores().length > 0,
    why: "Here because a task repeats at home."},
  "sep",
  // Only in an area with a book (#240, #255).
  {id: "book",     icon: ICON_PENCIL, label: "Book", more: true, passing: true, when: () => hasBook()},
  // Only once a day page has a tracker line on it.
  {id: "trackers", icon: ICON_TRENDUP, label: "Trackers", small: true, more: true, when: () => trackerList().length > 0},
  // Your areas are Horizon 2, so there is always something here to look at.
  {id: "horizons", icon: ICON.horizons, label: "Horizons", small: true, more: true,
    when: () => dirPagesInVisible("goal").length > 0, why: "Here because you wrote a goal."},
  {id: "pages",    icon: ICON.pages, label: "Pages", more: true,
    when: () => dirPagesInVisible("page").length + dirPagesInVisible("zettel").length > 0, why: "Here because you wrote a page of your own."},
  // Routines, checklists and templates: things you use, so not in Settings (#397).
  // The weekly review is a routine itself, so this is never empty.
  {id: "routines", icon: ICON_CHECKLIST, label: "Routines", small: true, more: true},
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
