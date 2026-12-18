/* One To Do task line, without its ⬜/✅: a trailing ★ is a star, and a
   trailing " - <word> <date>" is its due date when it reads as a date. */
function toDoTask(raw, done) {
  let title = String(raw).trim(), star = false, due = null;
  const unstar = () => { if (/\s*★\uFE0F?$/u.test(title)) { star = true; title = title.replace(/\s*★\uFE0F?$/u, ""); } };
  unstar();
  const m = title.match(/^(.*\S)\s+-\s+(\S.*)$/);
  if (m) { const d = toDoDue(m[2]); if (d) { due = d; title = m[1]; unstar(); } }
  return {title, done, star, due, notes: null, steps: []};
}
