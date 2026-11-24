/* Next › Agenda (#500): what has a day, by when -- Late, Today, Tomorrow,
   This week, Later. Only days with something on them, so it is never a month
   of empty boxes (the month grid waits under ⋯). Late heads it, in red. */
function viewAgenda(acts) {
  const today = todayISO(), tomorrow = shiftISO(today, 1), week = shiftISO(today, 7);
  const dated = acts.filter(a => a.due);
  const groups = [
    ["late", "Late", a => a.due < today],
    ["today", "Today", a => a.due === today],
    ["tomorrow", "Tomorrow", a => a.due === tomorrow],
    ["week", "This week", a => a.due > tomorrow && a.due <= week],
    ["later", "Later", a => a.due > week],
  ];
  const c = el("div", {class: "agenda"});
  for (const [id, label, fits] of groups) {
    const rows = dated.filter(fits).sort((x, y) => x.due.localeCompare(y.due));
    if (!rows.length) continue;
    c.append(el("div", {class: "section agenda-" + id},
      el("h3", {class: id === "late" ? "late" : ""}, label, el("span", {class: "n"}, String(rows.length))),
      taskCard(rows)));
  }
  if (!c.children.length) c.append(el("p", {class: "calm"}, "Nothing has a day yet. Give a task a date and it shows here."));
  const undated = acts.length - dated.length;
  if (undated) c.append(el("p", {class: "say"}, undated + " without a day are in List."));
  return c;
}
