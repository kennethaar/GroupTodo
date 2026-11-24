/* The weekly review as one guided path (#508): Get clear → Get current → Get
   creative, a step at a time. The rail on the left lists every step, ticked as
   done, and any step can be opened from it, so skipping is free and the card
   decks (the solitaire) are one click away, as before. The step shows what it
   means, its doors into the decks and lists, and that phase's lists folded
   under it. A progress line says how far, and about how long is left; Next
   step ticks it and goes on. When every step is done, a summary and Mark the
   review done. phaseOf(step) names its phase; lists(phase) its folded lists. */
function reviewWizard(all, ticks, phaseOf, lists) {
  const left = all.filter(s => !ticks.has(s.key));
  let cur = all.find(s => s.key === REVIEW_AT) || left[0] || null;
  const i = cur ? all.indexOf(cur) : all.length;
  const mins = s => Number(s.minutes) || 2;
  const minsLeft = left.reduce((n, s) => n + mins(s), 0);
  const to = s => { REVIEW_AT = s ? s.key : null; render(); };
  const rail = el("nav", {class: "rvrail", "aria-label": "Steps of the review"});
  let phase = null;
  all.forEach((s, n) => {
    const p = phaseOf(s);
    if (p !== phase) { phase = p; rail.append(el("h4", {}, (REVIEW_PHASES.find(([k]) => k === p) || [null, "Steps"])[1])); }
    const done = ticks.has(s.key);
    rail.append(el("button", {class: "rvstep" + (done ? " done" : "") + (s === cur ? " cur" : ""), "aria-current": s === cur ? "step" : null,
      onclick: () => to(s)}, el("span", {class: "rvn", "aria-hidden": "true"}, done ? "✓" : String(n + 1)), el("span", {translate: "no", html: renderInline(s.text)})));
  });
  const prog = el("div", {class: "rvprog"},
    el("div", {class: "pbar"}, el("i", {style: "width:" + Math.round(100 * (all.length - left.length) / Math.max(1, all.length)) + "%"})),
    el("span", {}, cur ? "Step " + (i + 1) + " of " + all.length + (minsLeft ? " · about " + minsLeft + " min left" : "") : "All " + all.length + " steps done"));
  let main;
  if (cur) {
    const count = cur.doors.map(reviewDoorCount).filter(Boolean).join(" · ");
    const next = () => { setReviewTick(cur.key, true); const after = all.slice(i + 1).find(s => !ticks.has(s.key) && s !== cur); to(after || null); };
    main = el("div", {class: "rvmain"},
      el("h2", {translate: "no", html: renderInline(cur.text)}),
      cur.note ? el("p", {class: "rnote"}, cur.note) : null,
      count ? el("p", {class: "chip"}, count) : null,
      cur.doors.length ? el("div", {class: "rvdoors"}, ...cur.doors.map(id => el("button", {class: "btn", onclick: () => goTour(id)}, tourLabel(id) + " ›")),
        // #501 the waiting-fors step deals the late ones as cards, as the list's Follow up does.
        cur.doors.some(id => /^waiting/.test(id)) && waitingRows().some(a => waitAge(a) >= 7)
          ? el("button", {class: "btn primary", onclick: () => openFollowUpDeck(waitingRows().filter(a => waitAge(a) >= 7))}, "Follow up") : null) : null,
      ...lists(phaseOf(cur)),
      el("div", {class: "rvnav"},
        el("button", {class: "btn ghost", disabled: i === 0, onclick: () => to(all[i - 1])}, "◂ Back"),
        el("span", {style: "flex:1"}),
        el("button", {class: "textbtn", onclick: () => to(all.slice(i + 1).find(s => !ticks.has(s.key)) || null)}, "Skip"),
        el("button", {class: "btn primary", onclick: next}, ticks.has(cur.key) ? "Next step ▸" : "Done, next step ▸")));
  } else {
    main = el("div", {class: "rvmain rvdone"},
      el("h2", {}, "The review is through"),
      el("p", {}, all.length + " steps done. " + visibleProjects("1").length + " active projects looked at, " +
        myOpen().filter(a => a.state !== "WAIT").length + " next actions in order, " + waitingRows().length + " waiting-fors checked."));
  }
  return el("div", {}, prog, el("div", {class: "rvgrid"}, rail, main));
}
