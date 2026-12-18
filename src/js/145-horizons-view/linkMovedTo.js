/* Where the project a link names is now: its status is in its path, so a link
   copied while it was active points at nothing once it is completed (#474).
   The same name under another status, or null. */
function linkMovedTo(path) {
  if (!statusDirOf(path) || V.pages.has(path)) return null;
  return ["1", "3", "2", "0", "-"].map(c => join(STATUS_DIRS[c], baseName(path) + ".md")).find(p => V.pages.has(p)) || null;
}
