/* Ticks are about this week's run, kept on this device. Marking the review
   done starts them over. */
function reviewTicks() {
  return reviewTickRecord().done;
}
