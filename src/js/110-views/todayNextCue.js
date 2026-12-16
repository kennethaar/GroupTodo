/* #495 Quiet one-line cue on Today for the next timed event / deadline and
   any birthday this week, replacing stacked countdown + birthday boxes. */
function todayNextCue() {
  const today = todayISO();
  const ev = upcomingEvents();
  const timed = ev.filter(e => {
    if (!e.time) return false;
    const m = minutesUntil(e.day, e.time);
    return m > -15 && m < 1440;
  }).sort(eventOrder)[0];
  const due = ev.filter(e => e.kind === "task" && e.key === "DEADLINE"
    && e.day >= today && e.day <= shiftISO(today, 1) && e !== timed)
    .sort(eventOrder)[0];
  const soon = upcomingBirthdays(7);
  if (!timed && !due && !soon.length) return null;

  const items = [];
  const openEv = e => e.kind === "birthday"
    ? openPageIn(e.b.space, e.b.path)
    : inSpace(e.a.space, () => openTaskDetail(e.a.path, e.a.block, e.a.space));
  if (timed) {
    items.push(el("button", {type: "button", class: "nc-item", title: humanWhen(timed.day, timed.time), onclick: () => openEv(timed)},
      el("b", {}, timed.title),
      el("span", {class: "nc-time", data: {day: timed.day, time: timed.time || ""}}, whenUntilWords(timed.day, timed.time))));
  }
  if (due) {
    items.push(el("button", {type: "button", class: "nc-item", title: humanDate(due.day), onclick: () => openEv(due)},
      el("span", {class: "nc-k"}, "Due"),
      el("b", {}, due.title),
      el("span", {class: "nc-time", data: {day: due.day, time: ""}}, whenUntilWords(due.day, ""))));
  }
  for (const b of soon.slice(0, 2)) {
    items.push(el("button", {type: "button", class: "nc-item", onclick: () => openPageIn(b.space, b.path)},
      el("span", {"aria-hidden": "true"}, svgIcon(ICON_CAKE)),
      el("b", {}, b.name),
      el("span", {class: "nc-sub"}, birthdayWhen(b))));
  }
  return el("div", {class: "nextcue"}, ...items);
}
