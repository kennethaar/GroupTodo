/* On top of a view opened from a weekly review step: the review's rail,
   Step n of N, the step, its other doors, the way back, and the one main
   button, Done · next: <step> (P17, P23, #508). It stays until the step is
   ticked or you go back to the review (P19). */
function reviewStrip() {
  const at = reviewStripStep();
  if (!at) return null;
  const {step} = at;
  const others = step.doors.filter(id => id !== REVIEW_STEP.door).map(id =>
    el("button", {class: "textbtn", type: "button", onclick: () => goReviewDoor(step, id)}, tourLabel(id) + " ›"));
  return el("div", {class: "rstrip", role: "region", "aria-label": "Weekly review step"},
    reviewRail(step),
    el("div", {class: "rstrip-where"},
      reviewWhere(step),
      el("span", {class: "rstrip-t", translate: "no", html: renderInline(step.text)}),
      others.length ? el("span", {class: "rstrip-also"}, "Also: ", ...others) : null),
    el("div", {class: "rstrip-acts"},
      /* In the catch-up's mini review the way back is to the step it came from,
         and Done · next is not the main button while its lines are left (#516 follow-up). */
      CU_RUN ? el("button", {class: "textbtn", type: "button", onclick: cuRunEnd}, "‹ " + cuFromName())
        : el("button", {class: "textbtn", type: "button", onclick: () => { REVIEW_STEP = null; go("review", {sub: "steps"}); }}, "‹ Weekly review"),
      CU_RUN && CU_RUN.phase !== "done" ? Object.assign(reviewDoneButton(step), {className: "btn rdone"}) : reviewDoneButton(step)));
}
