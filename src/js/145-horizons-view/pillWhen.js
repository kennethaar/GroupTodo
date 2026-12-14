/* The date a task's pill is about: the one missed, else the one ahead once
   its start has passed, else the first it has. The pill's menu opens on it. */
function pillWhen(b, due = dueDate(b)) {
  const day = OPEN_STATES[b.state] ? lateDay(b) : null, today = todayISO();
  if (day && (day <= today || (due && due < today))) {
    const w = ["SCHEDULED", "DEADLINE", "due"].map(k => dueWhen(b, [k])).find(w => w && w.day === day);
    return w || {key: null, day, time: null};
  }
  return dueWhen(b) || (due ? {key: null, day: due, time: null} : null);
}
