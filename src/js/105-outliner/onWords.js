/* Whether a point lies on the drawn words of a line, not on the empty room
   beside or around them. */
function onWords(unit, x, y) {
  if (!unit) return false;
  const walk = document.createTreeWalker(unit, NodeFilter.SHOW_TEXT);
  const r = document.createRange();
  for (let t = walk.nextNode(); t; t = walk.nextNode()) {
    if (!t.nodeValue.trim()) continue;
    r.selectNodeContents(t);
    for (const b of r.getClientRects())
      if (x >= b.left - 2 && x <= b.right + 2 && y >= b.top && y <= b.bottom) return true;
  }
  return false;
}
