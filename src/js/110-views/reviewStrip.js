/* A line on top of a view opened from a weekly review step: which step it is,
   its other doors, the way back, and Done, next step. One main button (P17);
   it stays until the step is ticked or you go back to the review (P19). */
function reviewStrip() {
  const at = reviewStripStep();
  if (!at) return null;
  const {step, i, all} = at;
  const ticks = reviewTicks();
  const next = all.slice(i + 1).find(s => !ticks.has(s.key)) || all.find(s => s !== step && !ticks.has(s.key));
  const done = () => {
    setReviewTick(step.key, true);
    if (next && next.doors.length) goReviewDoor(next, next.doors[0]);
    else { REVIEW_STEP = null; go("review", {sub: "steps"}); }
  };
  const others = step.doors.filter(id => id !== REVIEW_STEP.door).map(id =>
    el("button", {class: "textbtn", type: "button", onclick: () => goReviewDoor(step, id)}, tourLabel(id) + " ›"));
  return el("div", {class: "rstrip", role: "region", "aria-label": "Weekly review step"},
    el("div", {class: "rstrip-where"},
      el("span", {class: "rstrip-k"}, "Weekly review · " + (i + 1) + " of " + all.length),
      el("span", {class: "rstrip-t", translate: "no", html: renderInline(step.text)}),
      others.length ? el("span", {class: "rstrip-also"}, "Also: ", ...others) : null),
    el("div", {class: "rstrip-acts"},
      el("button", {class: "textbtn", type: "button", onclick: () => { REVIEW_STEP = null; go("review", {sub: "steps"}); }}, "‹ Review"),
      el("button", {class: "btn primary", type: "button", onclick: done}, next ? "Done, next step" : "Done")));
}
