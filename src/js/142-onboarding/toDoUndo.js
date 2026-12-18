/* Takes an import out again: the projects it made, the lines it added and
   the contexts only those lines used. */
function toDoUndo(did) {
  did.made.forEach(p => V.pages.has(p) && removePage(p));
  did.lines.forEach(({path, block}) => {
    const pg = getPage(path), at = pg ? pg.blocks.indexOf(block) : -1;
    if (at >= 0) { pg.blocks.splice(at, 1); touch(path); }
  });
  clearMemo();
  // A context page the import's lines brought about goes too, if nothing else uses it.
  if (did.ctxBefore) contextList().filter(c => !did.ctxBefore.has(c.toLowerCase())).forEach(c => {
    const p = contextPath(c);
    if (V.pages.has(p) && !leafActions().some(a => (a.context || "").toLowerCase() === c.toLowerCase())) removePage(p);
  });
  clearMemo(); render();
}
