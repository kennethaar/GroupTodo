/* Through one of a review step's doors, taking the step along, so the view
   it opens can say which step it is for and lead back (reviewStrip). */
function goReviewDoor(step, id, opts = null) {
  REVIEW_STEP = {key: step.key, door: id};
  if (id === "waiting" && opts) { go("waiting", Object.assign({sub: "list"}, opts)); return; }
  goTour(id);
}
