/* A step of the weekly review on a screen of its own (#508): the rail, Step
   n of N, what the step is and means, its substeps, what its door shows
   inside the review, then Back, Skip and the one main button. */
function viewReviewStep() {
  const all = reviewSteps().flatMap(g => g.steps);
  const ticks = reviewTicks();
  let i = REVIEW_STEP ? all.findIndex(s => s.key === REVIEW_STEP.key) : -1;
  // Opened without a step (a link, the help): the step you are on; none left, the finish.
  if (i < 0) i = all.findIndex(s => !ticks.has(s.key));
  if (i < 0) { REVIEW_STEP = null; state.sub = "finish"; return viewReviewFinish(); }
  REVIEW_STEP = {key: all[i].key, door: null};
  const step = all[i];
  const others = step.doors.filter(id => !reviewInFrame(id));
  /* While a project card waits for its answer, that is the main button:
     Done · next turns blue once every project is answered (#508). */
  const done = reviewDoneButton(step);
  if (step.doors.includes("solitaire") && reviewInFrame("solitaire") && reviewProjectDeck().left.length) done.classList.remove("primary");
  return el("div", {class: "wrap rstepview"},
    el("div", {class: "vback"}, el("button", {class: "textbtn", type: "button",
      onclick: () => { REVIEW_STEP = null; go("review", {sub: "steps"}); }}, "‹ Weekly review")),
    reviewRail(step),
    reviewWhere(step),
    el("h1", {class: "rstep-h", translate: "no", html: renderInline(step.text)}),
    step.note ? el("p", {class: "rwhy"}, step.note) : null,
    step.subs.length || !step.doors.length ? reviewSubList(step, ticks) : null,
    ...reviewStepBody(step),
    others.length ? el("p", {class: "rstrip-also"}, "Also: ", ...others.map(id =>
      el("button", {class: "textbtn", type: "button", onclick: () => goReviewDoor(step, id)}, tourLabel(id) + " ›"))) : null,
    el("div", {class: "rfoot"},
      el("button", {class: "textbtn", type: "button", onclick: () => i ? goReviewStep(all[i - 1]) : (REVIEW_STEP = null, go("review", {sub: "steps"}))}, "◂ Back"),
      el("button", {class: "textbtn", type: "button", onclick: () => goReviewStep(reviewNextAfter(step, all, ticks))}, "Skip"),
      el("span", {class: "rfoot-sp"}),
      done));
}
