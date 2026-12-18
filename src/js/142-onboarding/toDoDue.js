/* The date at the end of a To Do task's title, after " - " and a word such as
   "Due" or "Forfaller": "Tue, March 3, 2026", "tir. 17. des. 2024", "17.12.2024".
   Gives YYYY-MM-DD, or null when it is no date (then the dash stays in the title). */
function toDoDue(s) {
  s = String(s).normalize("NFC");
  const year = s.match(/(?:^|\D)(\d{4})(?!\d)/);
  if (!year) return null;
  const iso = (y, m, d) => {
    const t = new Date(Date.UTC(y, m, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m && t.getUTCDate() === d
      ? y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0") : null;
  };
  const words = (s.toLowerCase().match(/\p{L}+/gu) || []);
  if (words.length > 5) return null;
  const {months, days} = toDoNames();
  const found = words.filter(w => months.has(w));
  const mw = found.find(w => !days.has(w)) || found[0];
  if (mw != null) {
    const day = s.replace(year[1], " ").match(/(?:^|\D)(\d{1,2})(?!\d)/);
    return day ? iso(+year[1], months.get(mw), +day[1]) : null;
  }
  let m = s.match(/(\d{1,2})([./-])(\d{1,2})\2(\d{4})/);
  if (m) {
    const a = +m[1], b = +m[3];
    return m[2] === "/" && a <= 12 ? iso(+m[4], a - 1, b) : iso(+m[4], b - 1, a);
  }
  m = s.match(/(\d{4})\D{1,2}(\d{1,2})\D{1,2}(\d{1,2})/);
  return m ? iso(+m[1], +m[2] - 1, +m[3]) : null;
}
