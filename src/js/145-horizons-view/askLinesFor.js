/* What there is to ask somebody. Two kinds of line go to the same person: what
   they owe you, and your own tasks that name them -- the questions (mention).
   A question once asked waits on them, and still names them: it is asked again
   as a question, not chased as something they owe. */
function askLinesFor(name) {
  const waits = waitingOnFrom(name).map(a =>
    peopleOnLine(a.block || a).some(n => samePerson(n, name)) ? Object.assign({}, a, {mention: name}) : a);
  return waits.concat(askingAbout(name)
    .filter(a => !waits.some(w => w.block === a.block)));
}
