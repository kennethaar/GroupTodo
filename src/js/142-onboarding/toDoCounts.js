/* What a list holds, zeros left out: "6 tasks · 6 steps · 1 due date". */
function toDoCounts(l) {
  const o = toDoOpen(l), steps = o.reduce((s, t) => s + t.steps.length, 0), due = o.filter(t => t.due).length, tg = toDoListTags(l).length;
  return [toDoPl(o.length, "task", "tasks"), steps && toDoPl(steps, "step", "steps"), due && toDoPl(due, "due date", "due dates"),
    tg && toDoPl(tg, "tag", "tags")].filter(Boolean).join(" · ");
}
