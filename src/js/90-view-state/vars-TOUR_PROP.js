/* ============================================================
   [[go/...]] links: a line, a page or a help topic can point at a part of
   the app, and pressing the link takes you there. The tour project that
   once used them is gone (#540); a page an older version made still works.
   ============================================================ */
/* label: what the link reads as. go: where it actually goes. Nothing here is
   special-cased UI -- every destination is a thing the sidebar or a dialog can
   already reach, so the tour cannot drift away from the real app. */
const TOUR_DESTS = {
  todos:      {label: "Next",              go: () => go("next", {sub: "list"})},
  agenda:     {label: "Calendar",          go: () => go("next", {sub: "calendar"})},
  context:    {label: "Contexts",          go: () => go("contexts")},
  people:     {label: "People",            go: () => go("people")},
  projects:   {label: "Active projects",   go: () => go("projects", {statusCode: "1"})},
  checklists: {label: "Settings",  go: () => go("checklists")},
  horizons:   {label: "Horizons",          go: () => go("horizons", {horizonArea: null})},
  search:     {label: "Search",            go: () => goSearch()},
  today:      {label: "Journal",           go: () => go("today")},
  waiting:    {label: "Waiting for",       go: () => go("waiting", {sub: "board"})},
  someday:    {label: "Someday/Maybe",     go: () => go("projects", {sub: "list", statusCode: "2"})},
  solitaire:  {label: "Review projects",   go: () => go("review", {sub: "projects"})},
  actions:    {label: "Review actions",    go: () => go("review", {sub: "actions"})},
  days:       {label: "Clarify day pages", go: () => go("review", {sub: "days"})},
  reflect:    {label: "Reflect",           go: () => go("review", {sub: "reflect"})},
  weeks:      {label: "Look back and ahead", go: () => PREF.get("calendar.quick", "") ? go("review", {sub: "calendar"}) : goReviewSection("weeks")},
  duel:       {label: "Rank someday/maybe", go: () => { go("review", {sub: "projects"}); solGoPass(SD_PASS); }},
  holdduel:   {label: "Rank on hold, no date", go: () => { go("review", {sub: "projects"}); solGoPass(HD_PASS); }},
  report:     {label: "What moved",        go: () => go("projects", {sub: "report"})},
  vault:      {label: "Vault & sync",      go: () => openVaultDialog()},
  capture:    {label: "Capture",           go: () => focusCapture()},
  review:     {label: "Weekly review",     go: () => go("review")},
  keys:       {label: "Help",              go: () => openHelp("keys")},
};
