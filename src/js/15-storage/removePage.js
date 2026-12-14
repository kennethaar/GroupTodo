/* A file that may go only once the page its text went into is saved: the old
   file of a move or merge, or a conflict copy. doFlush() keeps it when that
   page could not be written (#570). */
function removeOnceSaved(rec, path, into) {
  if (!rec) return;
  const after = rec.after || (rec.after = new Map());
  for (const [old, to] of after) if (to === path) after.set(old, into);   // moved on before it was saved
  after.delete(into);
  after.set(path, into);
}
/* Not on disk: still to be written, or set aside by doFlush() because its
   file is loading, would not open, or has a name the folder refuses. Whoever
   moves something there must not take the original away (#570). */
const notSaved = (rec, path) => rec.dirty.has(path) || !!(rec.kept && rec.kept.has(path));
function removePage(path) {
  LOADED.get(V.space)?.after?.delete(path);
  V.pages.delete(path);
  V.dirty.delete(path);
  V.removed.add(path);
  addTombstone(path);
  scheduleFlush();
}
