/* Meeting notes: the line and its whole branch, every level, notes in one go
   and one undo (#366, #518), in All answers and Simple (#523). What is ticked
   is no note and stays. Null when nothing under it is asked. */
function clBranchNotes(r, deck) {
  const {path, block: b} = r;
  const under = new Set(), down = bs => { for (const k of bs || []) { under.add(k); down(k.children); } };
  down(b.children);
  const asked = deck.filter(x => x.path === path && under.has(x.block));
  if (!asked.length) return null;
  const said = "Leave it and the " + (asked.length === 1 ? "line" : asked.length) + " under it as notes";
  return {label: "Notes, with the " + asked.length + " under it", said, n: asked.length,
    how: said + ": every level, in one go.", run: p => asked.forEach(x => clDeal(p, x.block))};
}
