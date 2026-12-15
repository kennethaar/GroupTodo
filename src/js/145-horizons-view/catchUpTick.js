/* Ticks Catch up with an AI on its step of this week's review, or takes the
   tick off (#516 follow-up): on Apply, and on an answer with nothing new.
   Returns whether it was ticked before, for Undo. No step for it, nothing. */
function catchUpTick(on) {
  const step = catchUpItemStep();
  if (!step) return false;
  const key = catchUpTickKey(step), was = reviewTicks().has(key);
  if (was !== on) setReviewTick(key, on);
  return was;
}
