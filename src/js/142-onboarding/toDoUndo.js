/* Takes an import out again: the projects it made and the lines it added. */
function toDoUndo(did) {
  did.made.forEach(p => V.pages.has(p) && removePage(p));
  did.lines.forEach(({path, block}) => {
    const pg = getPage(path), at = pg ? pg.blocks.indexOf(block) : -1;
    if (at >= 0) { pg.blocks.splice(at, 1); touch(path); }
  });
  clearMemo(); render();
}
