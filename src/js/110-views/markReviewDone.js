// Log the weekly review as done today; its ticks start over (reviewTicks).
function markReviewDone() {
  setSetting("last_review", todayStamp());
  delete settingsPage().props.review_started;
  REVIEW_STEP = null;
  notify("Weekly review logged for " + humanDate(todayISO()) + ".");
  // #450 nothing calls for it now: Weekly review leaves the sidebar, and says so.
  const leaves = navItems().some(it => it && it.id === "review") && !reviewInNav();
  REVIEW_NAV.leaving = leaves;
  state.sub = "steps";
  renderNav();
  if (!celebrateReview(leaves)) go("review", {sub: "steps"});
}
