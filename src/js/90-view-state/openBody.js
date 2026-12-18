/* A line's notes without its folded note boxes, for anything that leaves the
   app: what you folded away, or an email you pasted, is yours to read (#571).
   pasted: the line only holds an email you pasted, so it stays behind whole. */
function openBody(block) {
  const lines = [];
  let folded = 0, left = 0;                        // how many fences deep in a folded note
  for (const line of block.body || []) {
    if (folded) { if (/^\s*```\s*$/.test(line)) folded--; else if (/^\s*```[^`]+$/.test(line)) folded++; continue; }
    if (fenceFolded(line)) { folded = 1; left++; continue; }
    lines.push(line);
  }
  return {lines, left, pasted: /^Pasted text: /.test(block.title || "") && /^\s*```/.test((block.body || [])[0] || "")};
}
