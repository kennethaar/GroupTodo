/* The one main button of a review step (P17, #508): ticks it and goes on,
   and says where to: "Done · next: Chase waiting for", or the finish. */
function reviewDoneButton(step) {
  const all = reviewSteps().flatMap(g => g.steps);
  const next = reviewNextAfter(step, all, reviewTicks());
  return el("button", {class: "btn primary rdone", type: "button", onclick: () => { setReviewTick(step.key, true); goReviewStep(next); }},
    "Done · next: " + (next ? next.text : "Finish"));
}
