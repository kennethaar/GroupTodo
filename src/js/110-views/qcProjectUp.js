/* Quick (#531): the line above b, when b would be the second to do under it
   and it is not a project yet. Its words name the project. */
function qcProjectUp(path, b) {
  const trail = branchTrail(getPage(path).blocks, b.id) || [], up = trail[trail.length - 2];
  if (!up || !bareLineName(up)) return null;
  if (linksIn(up.title || "").some(l => STATUS_DIRS[trim(l).split("/")[0]])) return null;
  return (up.children || []).some(k => k !== b && k.state === "TODO") ? up : null;
}
