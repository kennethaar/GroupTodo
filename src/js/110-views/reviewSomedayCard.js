/* Someday/Maybe and on hold, on its step's own screen (#508): one at a
   time, one question -- is it time to start it? Start it now (A), Not yet
   (Enter), Let it go (X); on hold also Hold until. Not yet marks it looked
   at this week; Let it go moves it to Cancelled, where it can be found. */
function reviewSomedayCard(step) {
  const {all, left} = reviewSomedayDeck();
  const duel = el("p", {class: "rstrip-also"}, el("button", {class: "textbtn", type: "button",
    onclick: () => goReviewDoor(step, step.doors.includes("duel") ? "duel" : "holdduel")}, "Two at a time ›"));
  if (!left.length) return el("div", {}, el("div", {class: "card rproj-none"},
    el("b", {}, all.length ? "All " + all.length + " looked at this week." : "Nothing on Someday/Maybe or on hold.")), duel);
  const r = left[0], held = solOpenHold(r);
  const props = inS(r, () => getPage(r.path)?.props || {});
  const made = dateIn(props.created || ""), outcome = inS(r, () => outcomeOf(r.path));
  const stamp = () => inS(r, () => { const page = getPage(r.path); page.props.reviewed = todayStamp(); touch(r.path); });
  const answers = {
    a: () => inS(r, () => {
      if (held) setProjectHold(r.path, null);
      if (statusDirOf(r.path) !== "1") setProjectStatus(r.path, "1", {ask: false}); else { stamp(); render(); }
    }),
    x: () => inS(r, () => setProjectStatus(r.path, "-")),
  };
  const notYet = reviewAnsBtn("Not yet", "Enter", () => { stamp(); clearMemo(); render(); }, "btn primary");
  const card = el("div", {class: "card rproj", onkeydown: reviewCardKeys(answers)},
    el("div", {class: "rproj-up"}, el("span", {class: "plain"},
      (held ? "On hold, no date" : "Someday/Maybe") + (made ? " · added " + (made === todayISO() ? "today" : humanDate(made)) : ""))),
    el("h3", {translate: "no"}, el("button", {class: "textbtn", type: "button", title: "Open the page",
      onclick: () => previewPage(r.space, r.path, true)}, inS(r, () => pageTitle(r.path)))),
    outcome ? el("div", {class: "rproj-row"}, el("span", {class: "rproj-k"}, "Outcome"),
      el("span", {translate: "no", html: renderInline(outcome)})) : null,
    el("div", {class: "rproj-ans"},
      reviewAnsBtn("Start it now", "A", answers.a), notYet, reviewAnsBtn("Let it go", "X", answers.x),
      held ? el("button", {class: "textbtn", type: "button", onclick: () => { stamp(); clearMemo(); render(); inS(r, () => openProjectHold(r.path)); }}, "Hold until…") : null,
      el("span", {class: "rfoot-sp"}),
      el("button", {class: "textbtn", type: "button", onclick: () => { REVIEW_PSKIP.add(r.space + "|" + r.path); render(); }}, "Skip this one")));
  setTimeout(() => { if (notYet.isConnected && (document.activeElement === document.body || !document.activeElement)) notYet.focus(); }, 0);
  return el("div", {}, card, duel);
}
