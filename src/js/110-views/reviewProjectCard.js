/* Review projects, on its step's own screen (#508): one active project at a
   time, asking what the three old lists asked -- what done looks like, what
   is next, and is it still on. Keep going (Enter), On hold (H), Someday (S)
   or Done (D); each answer marks it reviewed and the next one comes up. */
function reviewProjectCard(step) {
  const {all, left} = reviewProjectDeck();
  const full = el("p", {class: "rstrip-also"}, el("button", {class: "textbtn", type: "button",
    onclick: () => goReviewDoor(step, "solitaire")}, "Open the full project review ›"));
  if (!left.length) return el("div", {}, el("div", {class: "card rproj-none"},
    el("b", {}, all.length ? "All " + all.length + " reviewed this week." : "No active projects.")), full);
  const r = left[0], name = inS(r, () => pageTitle(r.path));
  const props = inS(r, () => getPage(r.path)?.props || {});
  const seen = dateIn(props.reviewed || ""), days = seen ? dateDiffDays(seen, todayISO()) : null;
  const outcome = inS(r, () => outcomeOf(r.path));
  const next = projectActions(r).find(a => a.state === "TODO" || a.state === "DOING");
  let total = 0, done = 0;
  inS(r, () => walkBlocks(getPage(r.path)?.blocks || [], b => {
    if (["TODO", "DOING", "WAIT", "HOLD", "DONE"].includes(b.state)) { total++; if (b.state === "DONE") done++; }
  }));
  const stamp = () => inS(r, () => { const page = getPage(r.path); runTemplateRules(page, "review", null); page.props.reviewed = todayStamp(); touch(r.path); });
  const answers = {
    keep: () => { stamp(); clearMemo(); render(); },
    h: () => { stamp(); clearMemo(); render(); inS(r, () => openProjectHold(r.path)); },
    s: () => inS(r, () => setProjectStatus(r.path, "2", {ask: false})),
    d: () => inS(r, () => setProjectStatus(r.path, "0")),
  };
  const ans = (label, key, act, cls) => el("button", {class: cls || "btn", type: "button",
    "aria-keyshortcuts": key === "Enter" ? null : key, onclick: act}, label, " ", el("kbd", {}, key));
  const keep = ans("Keep going", "Enter", answers.keep, "btn primary");
  const row = (label, ...v) => el("div", {class: "rproj-row"}, el("span", {class: "rproj-k"}, label), el("span", {}, ...v));
  const add = (label, fn) => el("button", {class: "textbtn", type: "button", onclick: () => inS(r, fn)}, label);
  const card = el("div", {class: "card rproj",
    onkeydown: e => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const act = answers[e.key.toLowerCase()];
      if (act && e.key.length === 1) { e.preventDefault(); e.stopPropagation(); act(); }
    }},
    el("div", {class: "rproj-up"}, parentLine(r.space, r.path), el("span", {class: "plain"}, days == null ? "never reviewed" : "reviewed " + days + (days === 1 ? " day" : " days") + " ago")),
    el("h3", {translate: "no"}, el("button", {class: "textbtn", type: "button", title: "Open the page",
      onclick: () => previewPage(r.space, r.path, true)}, name)),
    row("Outcome", outcome ? el("span", {translate: "no", html: renderInline(outcome)})
      : add("+ What does done look like?", () => openOutcomePrompt(r.path))),
    row("Next action", next ? el("span", {translate: "no", html: renderInline(next.title)})
      : add("+ Add physical next action", () => openAddNextAction(r.path))),
    total ? row("Progress", done + " of " + total + " done") : null,
    el("div", {class: "rproj-ans"}, keep, ans("On hold", "H", answers.h), ans("Someday", "S", answers.s), ans("Done", "D", answers.d),
      el("span", {class: "rfoot-sp"}),
      el("button", {class: "textbtn", type: "button", onclick: () => { REVIEW_PSKIP.add(r.space + "|" + r.path); render(); }}, "Skip this one")));
  setTimeout(() => { if (keep.isConnected && (document.activeElement === document.body || !document.activeElement)) keep.focus(); }, 0);
  return el("div", {}, card, full);
}
