/* What the pill says, its colour and its hover, for every list and card
   (#569). `whole`: the words say which date it is, so no Due goes before them. */
function pillSays(b, due) {
  const w = pillWhen(b, due), open = !!OPEN_STATES[b.state], today = todayISO();
  if (open && w.day < today && !isLate(b))
    return {words: "since " + shortDay(w.day), whole: true, cls: "ago calm", title: "Started " + humanWhen(w.day, w.time)};
  const title = "Due " + humanWhen(w.day, w.time);
  if (open && due < today && w.day > today) return {words: "Due " + shortDay(w.day), whole: true, cls: "ago calm", title};
  const {words, ago} = dueText(w.day, w.time, open);
  return {words, whole: ago, cls: (w.day < today ? "late" : w.day === today ? "today" : "") + (ago ? " ago" : ""), title};
}
