function render() {
  if (RENDER_HOLD) { RENDER_MISSED = true; return; }
  if (!V.loaded) return;
  if (SPACE_TRANSITION) return;
  const began = performance.now();
  refreshVisiblePageTemplate();
  flyHide();                 // it hangs off a line this redraw is about to replace
  suggestClose();
  captureScroll();
  clearMemo();
  QUIET_CACHE = null;
  if (!VIEWS[state.view]) state.view = "today";
  journalPaper(false);       // the bar's buttons home before the page they may stand in goes (#395)
  renderNav();
  renderSpacesButton();
  renderContextChip();
  scheduleMeetPaint();
  const c = $("#content");
  c.textContent = "";
  c.removeAttribute("aria-busy");
  FOCUS_NODE = null;
  /* A link on its way stands in the page's place until its page is in; then
     the page is drawn and its line picked, once (#474). */
  const link = LINK_OPENING && !LINK_OPENING.arrived ? LINK_OPENING : null;
  const linkHere = link && state.view === "page" && state.pagePath === link.path && linkReadyNow(link);
  if (linkHere) linkArrive(link);
  const linkWait = link && !linkHere && !folderAwayShown();
  let node = folderAwayShown() ? folderAwayPanel(V.space) : linkWait ? linkOpeningNode() : VIEWS[state.view]();
  if (linkWait) c.setAttribute("aria-busy", "true");
  if (FOCUS_NODE) node = el("div", {class: "wrap"}, FOCUS_NODE);
  c.append(node);
  // Where you left off, on any device, on top of the Journal (#492).
  const left = !linkWait && lastPlaceBar();
  // The folder question, once there is something to keep (#540).
  const folder = !linkWait && gsFolderBar();
  if (folder) c.prepend(folder);
  if (left) c.prepend(left);
  // A weekly review step you came out for, on top of everything (reviewStrip).
  const step = !linkWait && reviewStrip();
  if (step) c.prepend(step);
  document.body.classList.toggle("solview", node.classList.contains("solwrap"));
  /* #494 the top bar's capture field is gone where a list has its + Add row;
     the weekly review and natural planning keep it, for what comes to mind (#525). */
  document.body.classList.toggle("capview", state.view === "review" || state.view === "plan");
  journalPaper();
  hereDraw();                // who else is here, and on this page (#408)
  if (state.view !== "review") SIDE_FOLLOW = false;
  resolveAssets(c);          // before the scroll: a picture keeps the room it had (#382)
  restoreScroll();
  const title = state.view === "page" && state.pagePath ? pageTitle(state.pagePath) : VIEW_TITLE[state.view];
  document.title = (title ? title + " · " : "") + "GroupToDo";
  drawSidePage();
  gsDraw(linkWait);          // Getting started, its rule cards, and a page's first-visit offer (#540)
  usageNoteView();
  syncNavArrows();
  syncSendButton();
  applyRefocus();
  const ms = performance.now() - began;
  if (!INIT_DONE || ms > RENDER_SLOW_MS) loadMark("drew " + state.view + (state.pagePath ? " " + state.pagePath : ""), began);
  /* When a start's screen was first there to write in, and from where (#181). */
  const away = DRAW_NOTE && V.space && folderAwayShown();
  if (DRAW_NOTE && V.space && !(away && AWAY_SAID)) {
    const note = DRAW_NOTE;
    if (away) AWAY_SAID = true; else DRAW_NOTE = null;   // the panel is not the page: said once, the page waited for
    const rec = LOADED.get(V.space);
    loadStep(V.space, away ? "the Allow access panel on screen, " + note + " waits for your tap"
      : note + " on screen (" + state.view + "), from " + (rec && rec.backend && rec.backend.kind === "fs"
        ? "the folder" : "the browser copy: " + V.pages.size + " pages, today's page " +
          (V.pages.has(journalPath(todayISO())) ? "there" : "not there")));
  }
}
