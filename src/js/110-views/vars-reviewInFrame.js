/* A door whose view is shown inside the review's own step screen rather than
   opened under the strip (#508): the weeks, waiting for and the capture box. */
const reviewInFrame = id => id === "capture" || id === "waiting" || (id === "weeks" && !simpleOn("calendar.quick"));
