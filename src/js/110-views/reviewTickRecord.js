/* {done, day}: this device's ticks of the review under way, and the Journal
   day they are written on. With none here, such as in a new copy of the app,
   they come back from the Journal (#508). */
function reviewTickRecord() {
  const at = getSetting("last_review") || "";
  try {
    const t = JSON.parse(PREF.get("review.ticks", "{}") || "{}");
    if (t.at === at) return {done: new Set(t.done || []), day: t.day || ""};
  } catch (_) {}
  return reviewTicksFromJournal(dateIn(at));
}
