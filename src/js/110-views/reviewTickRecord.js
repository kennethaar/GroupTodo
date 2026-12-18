/* {done, day}: this device's ticks of the review under way, and the Journal
   day they are written on. With none here, such as in a new copy of the app,
   they come back from the Journal (#508). A step's own tick is always the
   Journal's, where there is one: the command line, or another device, may
   have done a step since this device last looked (kept: this device wrote
   its own there). */
function reviewTickRecord() {
  const at = getSetting("last_review") || "";
  try {
    const t = JSON.parse(PREF.get("review.ticks", "{}") || "{}");
    if (t.at === at) {
      const done = new Set(t.done || []), from = reviewTicksFromJournal(dateIn(at));
      const there = t.kept || (t.day && from.day > t.day) ? from : {day: ""};
      if (there.day) for (const s of reviewSteps().flatMap(g => g.steps)) {
        if (there.done.has(s.key)) done.add(s.key);
        // Started over there: its substeps go with it.
        else if (done.delete(s.key)) for (const x of s.subs) for (const k of [x, ...x.kids]) done.delete(k.key);
      }
      return {done, day: there.day || t.day || ""};
    }
  } catch (_) {}
  return reviewTicksFromJournal(dateIn(at));
}
