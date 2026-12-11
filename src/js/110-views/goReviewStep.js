/* Into a step of the weekly review (#508): through its first door, or onto a
   screen of its own, for a step done away from the app or one whose door is
   shown inside the review (reviewInFrame). No step: the finish screen. */
function goReviewStep(step) {
  if (!step) { REVIEW_STEP = null; go("review", {sub: "finish"}); return; }
  const d = step.doors[0];
  if (!d || reviewInFrame(d)) { REVIEW_STEP = {key: step.key, door: null}; go("review", {sub: "step"}); }
  else goReviewDoor(step, d);
}
