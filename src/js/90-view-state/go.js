function go(view, opts = {}) {
  navRecord();
  // Leaving the catch-up's mini review stops it; what it did not sort stays marked (#516 follow-up).
  if (CU_RUN && (view !== "review" || !["days", "actions"].includes(opts.sub || state.sub))) CU_RUN = null;
  /* Arriving from somewhere else opens a view at the reading last picked for
     it, or at its first, the list, which is also the quickest to draw. */
  if (view !== state.view) {
    state.jz = null;
    state.todayDay = null;
    state.todayWeek = null;
    state.bookEdit = false;
    state.waitFollow = false;
    if (!("sub" in opts)) state.sub = defaultSub(view);
  }
  if (view === "waiting" && opts.sub && opts.sub !== "list" && !("waitFollow" in opts)) state.waitFollow = false;
  /* ---------- arriving at the mind map ----------
     If you came from a page, that page is the middle, rather than whatever
     happens to have the most links in the vault. */
  const sub = opts.sub || (view === state.view ? state.sub : defaultSub(view));
  // Back on the review's own steps, the step you went out for is in sight there.
  if (view === "review" && !["days", "actions", "projects", "reflect", "calendar", "step"].includes(sub)) REVIEW_STEP = null;
  if (view === "pages" && sub === "mindmap" && opts.graphFocus == null &&
      state.view === "page" && state.pagePath)
    opts = Object.assign({graphFocus: (V.space || "") + "\u0000" + state.pagePath}, opts);
  state.view = view;
  GS_OPEN = false;           // Getting started folds away as you go (#540)
  // #500 remember the chosen context on this device when arriving at Next without an explicit filter,
  // only while that context still has open next actions so you never land on a stale empty screen.
  if (view === "next" && !("ctxFilter" in opts) && state.ctxFilter == null) {
    const saved = PREF.get("next.at", "");
    if (saved) {
      const alive = nextActions().some(a => saved === CTX_NONE ? !a.context : inContext(a, saved));
      if (alive) state.ctxFilter = saved; else PREF.set("next.at", "");
    }
  }
  Object.assign(state, opts);
  document.body.classList.remove("nav-open");
  closeSpacesMenu();
  render();
  navRecord();
}
