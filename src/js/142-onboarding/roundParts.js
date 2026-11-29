/* The parts a page's round shows, and their words: the help topic's legend,
   so help and the guide cannot drift apart. round picks which, in order;
   without it, the first four. Only what is on the screen now. */
function roundParts(id) {
  const t = HELP[id], legend = t?.legend || [], plain = s => s.replace(/^\?/, "");
  const sels = t?.round || legend.slice(0, 4).map(l => l[0]);
  return sels.map(s => legend.find(l => plain(l[0]) === plain(s))).filter(l => l && helpFind(l[0])).slice(0, 4);
}
