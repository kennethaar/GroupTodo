/* Inline disclosure state on Today (#495): kept in memory while you work so
   redraws after ticking or moving a task do not slam open sections shut. */
const TODAY_UI = {lateOpen: false, alsoOpen: false, comingOpen: false};
