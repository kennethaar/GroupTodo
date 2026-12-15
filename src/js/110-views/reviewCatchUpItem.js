/* Catch up with an AI as the first item of Empty your inboxes (#516
   follow-up): a tick of its own, which Apply sets, and Start. It is none of
   the step's substeps, so a step done without an AI is still done. */
function reviewCatchUpItem(step, ticks) {
  if (catchUpItemStep()?.key !== step.key) return null;
  const key = catchUpTickKey(step);
  return el("div", {class: "rcatch" + (ticks.has(key) ? " on" : "")},
    el("input", {type: "checkbox", id: "rcatch-tick", checked: ticks.has(key) ? "" : null, onchange: e => setReviewTick(key, e.target.checked)}),
    el("label", {for: "rcatch-tick"}, "Catch up with an AI"),
    el("span", {class: "plain"}, "finds answers, finished work and new tasks in your mail"),
    el("button", {class: "btn small", type: "button", onclick: () => openCatchUp()}, "Start"));
}
