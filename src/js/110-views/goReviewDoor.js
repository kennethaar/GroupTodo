/* Through one of a review step's doors, taking the step along, so the view
   it opens can say which step it is for and lead back (reviewStrip). */
function goReviewDoor(step, id) {
  REVIEW_STEP = {key: step.key, door: id};
  goTour(id);
  newsFirstUse(REVIEW_STRIP_NEWS, "New: the review step stays on screen while you work on it.");
}
