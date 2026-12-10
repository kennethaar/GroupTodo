/* A door whose view is shown inside the review's own step screen rather than
   opened under the strip (#508): the weeks, the mind dump, waiting for, the projects,
   someday/maybe and on hold, and the capture box. */
const reviewInFrame = id => id === "capture" || id === "today" || id === "waiting" || id === "solitaire" || id === "duel" || id === "holdduel" || (id === "weeks" && !simpleOn("calendar.quick"));
