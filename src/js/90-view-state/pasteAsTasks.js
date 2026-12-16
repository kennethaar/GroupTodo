/* A list pasted into a one-line box is still a list: one task per line. */
/* to (#494): the add row's place -- {path} a project, {context}, {who} a person. */
function pasteAsTasks(raw, to = {}) {
  const roots = parseOutlineText(raw);
  if (!roots.length) return null;
  const path = to.path || ensureJournal(todayISO());
  const context = to.context || (to.path || to.who ? null : state.context);
  const n = readyPastedBlocks(roots, {defaultState: "TODO", context, outlineRoots: true, when: true});
  for (const blk of roots) getPage(path).blocks.push(blk);
  if (to.path) for (const blk of roots) stampAddedIfMissing(path, blk);
  if (to.who) for (const blk of roots) if (blk.state) assignBlock(path, blk, to.who, true);
  touch(path); noteTodoTouched(); render();
  return {path, roots, n};
}
