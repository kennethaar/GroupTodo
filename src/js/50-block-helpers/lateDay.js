/* The day that makes a task late once it has passed (#569): its Due date. A
   start date alone promises nothing, so it never does. What you wait for, its
   follow-up, and anything that repeats, its round, have their date as the
   start, so there the first of the two counts. A step with no date of its own
   answers to the line above, as in effectiveDue. */
function lateDay(b) {
  for (let p = b; p; p = OPEN_STATES[b.state] ? p._parent : null) {
    if (p !== b && p.state && !OPEN_STATES[p.state]) continue;
    const start = dateIn(blockProp(p, "SCHEDULED"));
    const due = dateIn(blockProp(p, "DEADLINE")) || dateIn(blockProp(p, "due"));
    if (!start && !due) continue;
    return p.state === "WAIT" || repeatOf(p) ? [start, due].filter(Boolean).sort()[0] : due;
  }
  return null;
}
