/* The answer before the details (#510): one sentence for this week -- what
   got done and in how many projects, the hours clocked, and the deadlines in
   the week ahead. Each part is said only when there is something in it. */
function reportSentence() {
  const today = todayISO(), from = weekStartISO(today), ahead = shiftISO(today, 7);
  const done = completedSince(from).filter(r => !r.undated && r.when >= from && r.when <= today);
  const projects = new Set(done.map(r => r.project || r.path).filter(Boolean)).size;
  let mins = 0;
  try {
    for (const e of sheetEntries(sheetById("clients")))
      if (e.date >= from && e.date <= today) mins += Number(e.min ?? e.minutes ?? 0) || 0;
  } catch (_) { mins = 0; }
  const deadlines = visibleProjects("1").filter(r => {
    const d = inSpace(r.space, () => dateIn(getPage(r.path)?.props?.deadline || getPage(r.path)?.props?.due));
    return d && d > today && d <= ahead;
  }).length;
  const parts = [done.length + " done" + (projects ? " in " + projects + (projects === 1 ? " project" : " projects") : "")];
  if (mins) parts.push(Math.floor(mins / 60) + " h " + (mins % 60) + " m clocked");
  if (deadlines) parts.push(deadlines + (deadlines === 1 ? " deadline" : " deadlines") + " next week");
  return "This week: " + parts.join(" · ") + ".";
}
