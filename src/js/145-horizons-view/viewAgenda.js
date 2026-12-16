/* #500 Next › Agenda: dated open actions grouped by urgency into Late, Today,
   Tomorrow, This week and Later, hiding empty buckets. Birthdays appear gently
   in their bucket. The month grid waits under ⋯ › Month. */
function viewAgenda() {
  const c = el("div", {class: "tlist"});
  const today = todayISO(), tomorrow = shiftISO(today, 1);
  // #500 P25: a task added on Agenda without a date word lands in Today so it stays in view.
  c.append(addTaskRow({due: today, label: "Today"}));
  // End of this calendar week (Sunday), or at least 6 days ahead if already Sunday.
  const dow = (new Date(today + "T00:00:00Z").getUTCDay() + 6) % 7; // Mon=0 .. Sun=6
  const weekEnd = shiftISO(today, Math.max(6 - dow, 2));
  const items = leafActions().filter(a => a.due && OPEN_STATES[a.state])
    .sort((x, y) => x.due.localeCompare(y.due) || (y.urgency || 0) - (x.urgency || 0));

  const fmtDay = iso => new Date(iso + "T00:00:00Z").toLocaleDateString(appLocale(),
    {weekday: "short", day: "numeric", month: "short", timeZone: "UTC"});

  const buckets = [
    {k: "late",     label: "Late", cls: "late", rows: [], bdays: []},
    {k: "today",    label: "Today · " + fmtDay(today), cls: "today", rows: [], bdays: []},
    {k: "tomorrow", label: "Tomorrow · " + fmtDay(tomorrow), cls: "", rows: [], bdays: []},
    {k: "week",     label: "This week", cls: "", rows: [], bdays: []},
    {k: "later",    label: "Later", cls: "", rows: [], bdays: []},
  ];
  const byKey = Object.fromEntries(buckets.map(b => [b.k, b]));
  for (const a of items) {
    // Only a missed Due/follow-up/repeat is late (#569); an earlier start date is available today.
    if (isLate(a.block)) byKey.late.rows.push(a);
    else if (a.due <= today) byKey.today.rows.push(a);
    else if (a.due === tomorrow) byKey.tomorrow.rows.push(a);
    else if (a.due <= weekEnd) byKey.week.rows.push(a);
    else byKey.later.rows.push(a);
  }
  // Upcoming birthdays within the next 30 days sit quietly at the top of their bucket.
  const bdayLimit = shiftISO(today, 30);
  for (const b of birthdays()) {
    const mmdd = b.day.slice(5);
    let iso = today.slice(0, 4) + "-" + mmdd;
    if (iso < today) iso = String(Number(today.slice(0, 4)) + 1) + "-" + mmdd;
    if (iso > bdayLimit) continue;
    const hit = iso === today ? byKey.today : iso === tomorrow ? byKey.tomorrow
      : iso <= weekEnd ? byKey.week : byKey.later;
    hit.bdays.push({b, iso});
  }

  let any = false;
  for (const bk of buckets) {
    if (!bk.rows.length && !bk.bdays.length) continue;
    any = true;
    const card = el("div", {class: "card"});
    for (const {b, iso} of bk.bdays) {
      card.append(el("button", {type: "button", class: "ag-bday",
        onclick: () => openPageIn(b.space, b.path)},
        "\u{1F382} " + b.name + "'s birthday" + (iso > tomorrow ? " · " + fmtDay(iso) : "")));
    }
    for (const a of bk.rows) card.append(taskRow(a, {agenda: true}));
    c.append(el("section", {class: "ag-sec"},
      el("div", {class: "ag-h" + (bk.cls ? " " + bk.cls : "")},
        bk.label, el("span", {class: "n"}, String(bk.rows.length || bk.bdays.length))),
      card));
  }
  if (!any) c.append(emptyCard("Nothing with a due date yet. Add a date like tomorrow or Fri to any task."));
  return c;
}
