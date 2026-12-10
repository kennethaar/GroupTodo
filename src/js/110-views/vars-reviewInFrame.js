/* A door whose view is shown inside the review's own step screen rather than
   opened under the strip (#508): the weeks, and the capture box. */
const reviewInFrame = id => id === "capture" || (id === "weeks" && !simpleOn("calendar.quick"));
