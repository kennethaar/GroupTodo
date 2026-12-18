/* Where everything goes, in a few words. Done tasks arrive marked done and
   never count as Active. */
function toDoPlan(r, st) {
  let projects = 0, journal = 0, someday = 0, withCtx = 0, done = 0;
  r.lists.forEach((l, i) => {
    const o = toDoOpen(l), b = st.pick[i], listCtx = b === "tasks" && st.ctx[i];
    if (b === "each") projects += o.length; else if (b === "one") projects += o.length ? 1 : 0;
    else if (b === "tasks") journal += o.length; else someday += o.length;
    o.forEach(t => {
      const own = toDoConv(t.title, st, i).ctx;
      if (own || listCtx) withCtx++;
      t.steps.forEach(x => { if (toDoConv(x.title, st, i).ctx || listCtx) withCtx++; });
    });
    done += l.tasks.length - o.length;
  });
  const parts = [projects && toDoPl(projects, "project", "projects") + " to Active",
    journal && toDoPl(journal, "task", "tasks") + " to your Journal",
    someday && toDoPl(someday, "task", "tasks") + " to Someday/Maybe"].filter(Boolean);
  if (withCtx) parts.push(toDoPl(withCtx, "task", "tasks") + " with a context");
  if (st.withDone && done) parts.push(done + " marked done");
  return parts;
}
