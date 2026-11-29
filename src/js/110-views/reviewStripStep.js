/* The step the review strip is about, with its place in the list, or null:
   none was opened, it is ticked, or you are on the review's steps already. */
function reviewStripStep() {
  if (!REVIEW_STEP) return null;
  if (state.view === "review" && !["days", "actions", "projects", "reflect", "calendar"].includes(state.sub === "calendar" ? "calendar" : subNow())) return null;
  const all = reviewSteps().flatMap(g => g.steps);
  const i = all.findIndex(s => s.key === REVIEW_STEP.key);
  if (i < 0 || reviewTicks().has(all[i].key)) return null;
  return {step: all[i], i, all};
}
