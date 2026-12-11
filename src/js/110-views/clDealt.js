/* The lines Clarify has had an answer for, as clKey()s (#95). A note stays a
   plain line, so the answer is kept on its day page, as clarified_lines:: with
   a short mark per line's words: it lasts past the week and travels with the
   folder to another device or a new copy. What this device kept before, in
   any week, still counts. */
function clDealt() {
  const out = new Set();
  try {
    const o = JSON.parse(PREF.get("clarify.dealt", "") || "null");
    if (o && Array.isArray(o.keys)) for (const k of o.keys) out.add(k);
  } catch (_) {}
  const today = todayISO();
  for (let n = 0; n <= DAY_REVIEW_DAYS; n++) {
    const path = journalPath(shiftISO(today, -n));
    const page = V.pages.has(path) ? getPage(path) : null, marks = clLineMarks(page);
    if (marks.size) walkBlocks(page.blocks, b => { if (marks.has(clLineMark(b))) out.add(clKey(path, b)); });
  }
  return out;
}
