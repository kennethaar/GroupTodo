/* A door whose view is shown inside the review's own step screen rather than
   opened under the strip (#508): the weeks, waiting for, the projects and the capture box. */
const reviewInFrame = id => id === "capture" || id === "waiting" || id === "solitaire" || (id === "weeks" && !simpleOn("calendar.quick"));
