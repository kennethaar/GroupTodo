/* One To Do task line, without its ⬜/✅: a trailing ★ or ✭ is a star, and a
   trailing " - <word> <date>" is its due date when it reads as a date. The
   plain text email has the date in brackets, "(Mon, 4 Nov 2024)"; brackets that
   do not start with a weekday are the title's own. */
function toDoTask(raw, done) {
  let title = String(raw).trim(), star = false, due = null;
  const unstar = () => { if (/\s*[★✭]\uFE0F?$/u.test(title)) { star = true; title = title.replace(/\s*[★✭]\uFE0F?$/u, ""); } };
  unstar();
  const b = title.match(/^(.*\S)\s+\((\p{L}+)(\W[^()]*)\)$/u);
  const m = b && toDoNames().days.has(b[2].normalize("NFC").toLowerCase()) ? [b[0], b[1], b[2] + b[3]]
    : title.match(/^(.*\S)\s+-\s+(\S.*)$/);
  if (m) { const d = toDoDue(m[2]); if (d) { due = d; title = m[1]; unstar(); } }
  return {title, done, star, due, notes: null, steps: []};
}
