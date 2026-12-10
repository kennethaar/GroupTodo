function viewReview() {
  // Health is reached from the review's own links, not a tab of its own, so subNow() would turn it away.
  // So is the calendar's Quick way (#534), reached from its section and the step.
  const sub = state.sub === "health" || state.sub === "calendar" ? state.sub : subNow();
  if (sub === "days") return viewDayReview();
  if (sub === "projects") return viewSolitaire();
  if (sub === "actions") return viewActSolitaire();
  if (sub === "reflect") return viewReflect();
  if (sub === "calendar") return viewQuickCalendar();
  if (sub === "step") return viewReviewStep();
  if (sub === "finish") return viewReviewFinish();
  const c = el("div", {class: "wrap rstart"});
  const last = dateIn(getSetting("last_review"));
  const groups = reviewSteps();
  const ticks = reviewTicks();
  const all = groups.flatMap(g => g.steps);
  const done = all.filter(s => ticks.has(s.key)).length;
  // One counter, the same as the rail and the step screens say (#508).
  c.append(vhead("Weekly review", (last ? "Last done " + humanDate(last) + " · " : "") + done + " of " + all.length + " done"));
  if (sub === "health") { c.append(viewHealth()); return c; }
  /* The start page (#508): David Allen's three parts, every step in sight,
     the one you are on lit; a part all done is one line. One button goes on
     where you are. Each part keeps the lists it is done with, folded, below
     its steps -- in get current the action lists, the calendar back and
     ahead. Waiting for, the projects and someday are on their own steps. */
  const now = all.find(s => !ticks.has(s.key));
  c.append(reviewRail(now), el("div", {class: "rfoot rgo-row"},
    el("button", {class: "btn primary rgo", type: "button", onclick: () => goReviewStep(now)},
      !now ? "Finish ›" : done ? "Continue at step " + (all.indexOf(now) + 1) + " ›" : "Start with step 1 ›"),
    el("span", {class: "rfoot-sp"}),
    now ? el("button", {class: "textbtn", type: "button", onclick: () => goReviewStep(null)}, "Finish now") : null));
  const row = (s, n) => {
    const on = ticks.has(s.key), cur = s === now;
    /* A count is the step's own job's (#508): what is left from past weeks
       belongs to looking back, not ahead; late actions are not what emptying
       your head onto the Journal is about. */
    const count = on ? "" : s.doors.filter(id => id !== "today" && !(id === "weeks" && s.doors.includes("agenda")))
      .map(reviewDoorCount).filter(Boolean).join(" · ");
    const subsDone = s.subs.filter(x => ticks.has(x.key)).length;
    return el("div", {class: "task rstep" + (on ? " done" : "") + (cur ? " now" : ""), onclick: () => goReviewStep(s)},
      el("button", {class: "rtick", role: "checkbox", "aria-checked": String(on), "aria-label": "Done: " + s.text,
        onclick: e => { e.stopPropagation(); setReviewTick(s.key, !on); }}, on ? svgIcon(ICON_CHECK) : String(n)),
      el("div", {class: "t-body", style: "text-align:left"},
        el("div", {class: "t-title", translate: "no", html: renderInline(s.text)}),
        (cur && s.note) || count || (s.subs.length && !on) ? el("div", {class: "t-meta"},
          cur && s.note ? el("span", {class: "rnote"}, s.note) : null,
          count ? el("span", {class: "chip"}, count) : null,
          // #539: how far its checklist has come.
          s.subs.length && !on ? el("span", {class: "chip"}, subsDone + " of " + s.subs.length) : null) : null),
      el("span", {class: "rnum", "aria-hidden": "true"}, "›"));
  };
  const listFold = s => reviewFold("@" + s.title, {id: s.id ? "rsec-" + s.id : null},
    [s.title, el("span", {class: "plain"}, "· " + s.items.length + " · " + s.hint)],
    pagedCard(s.items, it => el("div", {class: "dash-item",
      onclick: () => it.block ? openTaskDetail(it.path, it.block) : previewPage(it.space || V.space, it.path)},
      el("span", {style: "flex:1;min-width:0", translate: "no", html: renderInline(it.text)}),
      // Where it is written, by the page's name rather than its file.
      el("span", {class: "p"}, /\.md$/.test(it.sub || "") ? baseName(it.sub) : it.sub || ""),
      el("button", {class: "fix", onclick: e => { e.stopPropagation(); it.act(); }}, it.fix)), "", 8));
  const phaseOf = g => REVIEW_PHASES.find(([k]) => new RegExp("\\b" + k + "\\b", "i").test(g.title || ""))?.[0];
  const lists = reviewSections().filter(s => s.items.length);
  const part = (label, steps, mine, first) => {
    const left = steps.filter(s => !ticks.has(s.key)).length, over = steps.length && !left;
    return el("section", {class: "rphase" + (over ? " done" : "")},
      el("h2", {class: "rphase-h"}, label, steps.length ? el("span", {class: "plain"}, over ? [" · ", svgIcon(ICON_CHECK), " all done"]
        : " · " + (steps.length - left) + " of " + steps.length) : null),
      !steps.length ? null : over ? el("div", {class: "card rphase-line"}, ...steps.map((s, i) => el("button", {class: "textbtn", type: "button",
        onclick: () => goReviewStep(s)}, (i ? "· " : "") + plainTitle(s.text))))
        : el("div", {class: "card"}, ...steps.map((s, i) => row(s, first + i + 1))),
      mine.length ? el("div", {class: "rlists"}, ...mine) : null);
  };

  for (const g of groups) {
    const k = phaseOf(g);
    if (k && groups.find(x => phaseOf(x) === k) !== g) continue;
    const steps = k ? groups.filter(x => phaseOf(x) === k).flatMap(x => x.steps) : g.steps;
    const mine = k ? lists.filter(s => s.phase === k).map(listFold) : [];
    if (k === "current") mine.splice(lists.filter(s => s.phase === k && s.kind === "actions").length, 0, reviewWeeks());
    c.append(part(k ? REVIEW_PHASES.find(p => p[0] === k)[1] : g.title || "Steps", steps, mine, all.indexOf(steps[0])));
  }
  // A part of Allen's with lists but no steps in your list still shows its lists.
  for (const [k, label] of REVIEW_PHASES) if (!groups.some(g => phaseOf(g) === k)) {
    const mine = lists.filter(s => s.phase === k).map(listFold);
    if (k === "current") mine.push(reviewWeeks());
    if (mine.length) c.append(part(label, [], mine, 0));
  }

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
  c.append(el("div", {class: "rfoot"}, el("span", {class: "rfoot-sp"}),
    el("button", {class: "textbtn", type: "button", title: "The steps are the routine Weekly review in Settings", onclick: editReviewSteps}, "Edit the steps")));
  return c;
}
