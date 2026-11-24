function viewReview() {
  // Health is reached from the review's own links, not a tab of its own, so subNow() would turn it away.
  const sub = state.sub === "health" ? "health" : subNow();
  if (sub === "days") return viewDayReview();
  if (sub === "projects") return viewSolitaire();
  if (sub === "actions") return viewActSolitaire();
  if (sub === "reflect") return viewReflect();
  const c = el("div", {class: "wrap"});
  const last = dateIn(getSetting("last_review"));
  const groups = reviewSteps();
  const ticks = reviewTicks();
  const all = groups.flatMap(g => g.steps);
  const done = all.filter(s => ticks.has(s.key)).length;
  c.append(vhead("Weekly review", (last ? "Last done " + humanDate(last) : "Clear, current, creative") +
    " · " + done + " of " + all.length + " done", viewSeg("review")));
  if (sub === "health") { c.append(viewHealth()); return c; }
  /* The page follows David Allen's three parts: get clear, get current, get
     creative (#508: one guided path, see reviewWizard). A list of the review
     is a fold under the step of its phase. */
  const listFold = s => reviewFold("@" + s.title, {id: s.id ? "rsec-" + s.id : null},
    [s.title, el("span", {class: "plain"}, "· " + s.items.length + " · " + s.hint)],
    pagedCard(s.items, it => el("div", {class: "dash-item",
      onclick: () => it.block ? openTaskDetail(it.path, it.block) : previewPage(it.space || V.space, it.path)},
      el("span", {style: "flex:1;min-width:0", translate: "no", html: renderInline(it.text)}),
      // Where it is written, by the page's name rather than its file.
      el("span", {class: "p"}, /\.md$/.test(it.sub || "") ? baseName(it.sub) : it.sub || ""),
      el("button", {class: "fix", onclick: e => { e.stopPropagation(); it.act(); }}, it.fix)), "", 8));
  const phaseOf = g => REVIEW_PHASES.find(([k]) => new RegExp("\\b" + k + "\\b", "i").test(g.title || ""))?.[0];
  /* #508 one guided path instead of folds: the rail, the step, its lists. */
  const stepPhase = s => phaseOf(groups.find(g => g.steps.includes(s)) || {}) || null;
  const lists = reviewSections().filter(s => s.items.length);
  const phaseLists = k => {
    const mine = lists.filter(s => s.phase === k).map(listFold);
    if (k === "current") mine.push(reviewWeeks());
    return mine;
  };
  c.append(reviewWizard(all, ticks, stepPhase, phaseLists));

  // "The review is due" only leads back here, so it is not said on the review itself.
  const worth = attention().filter(nd => nd.id !== "review");
  if (worth.length) {
    c.append(reviewFold("@worth", {}, ["Worth a look", el("span", {class: "plain"}, "· " + worth.length),
      // A button in the headline does its own thing rather than folding it.
      el("button", {class: "textbtn", onclick: e => { e.preventDefault(); openNudgeExplainer(); }}, "Why these?")],
      el("div", {class: "card"}, ...worth.map(nd => el("button", {class: "task attn " + (nd.level || ""),
        title: NUDGE_WHY[nd.id] || "", onclick: nd.act || (() => {})},
        el("span", {class: "attn-n"}, nd.count != null ? String(nd.count) : "!"),
        el("div", {class: "t-body", style: "text-align:left"}, el("div", {class: "t-title"}, nd.label)),
        el("span", {class: "rnum"}, "›"))))));
  }
  // Broken links and lines written twice: the vault's own tidying, not a part of the review.
  const health = healthScan().length, twice = duplicateLinePages().length;
  if (health || twice) {
    const toHealth = label => el("button", {class: "fix", onclick: () => go("review", {sub: "health"})}, label);
    c.append(reviewFold("@tidy", {}, ["Housekeeping", el("span", {class: "plain"}, "· " + (health + twice))],
      el("div", {class: "card"},
        health ? el("div", {class: "dash-item"}, el("span", {style: "flex:1"}, health + " broken link" + (health === 1 ? "" : "s") +
          " or missing title" + (health === 1 ? "" : "s")), toHealth("fix")) : null,
        twice ? el("div", {class: "dash-item"}, el("span", {style: "flex:1"}, twice + (twice === 1 ? " page has" : " pages have") +
          " a line written twice"), toHealth("tidy")) : null)));
  }
  c.append(el("div", {style: "display:flex;gap:8px;margin-top:18px;align-items:center;flex-wrap:wrap"},
    el("button", {class: "btn primary", onclick: () => {
      setSetting("last_review", todayStamp());
      notify("Weekly review logged for " + humanDate(todayISO()) + ".");
      // #450 nothing calls for it now: Weekly review leaves the sidebar, and says so.
      const leaves = navItems().some(it => it && it.id === "review") && !reviewInNav();
      REVIEW_NAV.leaving = leaves;
      renderNav();
      if (!celebrateReview(leaves)) render();
    }}, done === all.length && all.length ? "All done - mark the review done" : "Mark the review done"),
    el("button", {class: "textbtn", title: "The steps are the routine Weekly review in Settings", onclick: editReviewSteps}, "Edit the steps"),
    // Off is the whole celebration; quiet is the starfield without sound.
    el("button", {class: "textbtn", title: "The starfield after the review is marked done",
      onclick: () => { PREF.set("review.celebrate", {on: "quiet", quiet: "off", off: "on"}[PREF.get("review.celebrate", "on")] || "on"); render(); }},
      "Celebration: " + {on: "on", quiet: "no sound", off: "off"}[PREF.get("review.celebrate", "on")])));
  return c;
}
