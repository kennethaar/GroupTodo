/* Month names (long, short and the form used inside a date, such as Russian
   "декабря") and weekday names in every TODO_LOCALES language, lowercased and
   without dots. Built once. */
function toDoNames() {
  if (TODO_NAMES) return TODO_NAMES;
  const months = new Map(), days = new Set();
  const norm = s => s.normalize("NFC").toLowerCase().replace(/\./g, "").trim();
  for (const loc of TODO_LOCALES) {
    for (let m = 0; m < 12; m++) {
      const d = new Date(Date.UTC(2024, m, 15, 12));
      for (const o of [{month: "long"}, {month: "short"}, {day: "numeric", month: "long"}, {day: "numeric", month: "short"}]) {
        const p = new Intl.DateTimeFormat(loc, {...o, timeZone: "UTC"}).formatToParts(d).find(x => x.type === "month");
        const k = p && norm(p.value);
        if (k && !/^\d+$/.test(k) && !months.has(k)) months.set(k, m);
      }
    }
    for (let w = 0; w < 7; w++) {
      const d = new Date(Date.UTC(2024, 0, 1 + w, 12));
      for (const f of ["long", "short"]) days.add(norm(new Intl.DateTimeFormat(loc, {weekday: f, timeZone: "UTC"}).format(d)));
    }
  }
  return (TODO_NAMES = {months, days});
}
