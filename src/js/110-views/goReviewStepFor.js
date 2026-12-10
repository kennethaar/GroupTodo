/* A nudge into the review step that deals with it, by the step's door, so the
   rail and its strip come along (#508): its screen when the door is shown on
   it, else through that door. A list of your own without it: the door alone. */
function goReviewStepFor(id) {
  const step = reviewSteps().flatMap(g => g.steps).find(s => s.doors.includes(id));
  if (!step) goTour(id);
  else if (reviewInFrame(id)) goReviewStep(step);
  else goReviewDoor(step, id);
}
