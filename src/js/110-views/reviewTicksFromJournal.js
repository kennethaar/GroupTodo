/* The step ticks kept under Weekly review on the newest Journal day after
   the last review (writeReviewTrackers), as {done, day} (#508). A Weekly
   review line with no tracker lines under it, such as a routine's, is passed.
   review_started:: is the day a review was begun over from the command line,
   which can be the day the last one was finished. */
function reviewTicksFromJournal(last) {
  const steps = reviewSteps().flatMap(g => g.steps);
  const begun = dateIn(getSetting("review_started"));
  for (let day = todayISO(), n = 0; n < 60 && (!last || day > last || (begun && day >= begun)); day = shiftISO(day, -1), n++) {
    const path = journalPath(day);
    if (!V.pages.has(path)) continue;
    const head = getPage(path).blocks.find(b => !b.state && plainTitle(b.title || "").toLowerCase() === "weekly review");
    const lines = (head?.children || []).map(b => parseTracker(b.title)).filter(t => t && t.name.startsWith(REVIEW_TRACKER_PREFIX));
    if (!lines.length) continue;
    const on = new Set(lines.filter(t => t.raw).map(t => t.key));
    return {done: new Set(steps.filter(s => on.has("tracker-" + reviewStepSlug(s.text) + "_c")).map(s => s.key)), day};
  }
  return {done: new Set(), day: ""};
}
