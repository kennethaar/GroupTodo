/* Project status visual metadata: one universal glyph + semantic class shared
   across inline project links, project cards, and page status pills (#563). */
const PROJ_STATUS_META = {
  "1":    {cls: "ps-1",    glyph: "\u25B6", label: "Active"},
  "3":    {cls: "ps-3",    glyph: "\u25F7", label: "Waiting"},
  "hold": {cls: "ps-hold", glyph: "\u23F8", label: "On hold"},
  "2":    {cls: "ps-2",    glyph: "\u25CC", label: "Someday"},
  "0":    {cls: "ps-0",    glyph: "\u2713", label: "Done"},
  "-":    {cls: "ps-x",    glyph: "\u2715", label: "Cancelled"},
};
const projectVisualState = (path, fallback) => {
  if (path && getPage(path)) {
    if (projectHold(path)) return "hold";
    return statusDirOf(path) || fallback || "1";
  }
  return fallback || "1";
};
