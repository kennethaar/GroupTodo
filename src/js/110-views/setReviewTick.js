function setReviewTick(key, on) {
  const s = reviewTicks();
  if (on) s.add(key); else s.delete(key);
  /* A substep's step is done when all its substeps are, and not while one is
     left; the same for a substep and the lines under it. Ticking a substep
     ticks its lines (#539). */
  const both = (k, v) => v ? s.add(k) : s.delete(k);
  const parent = reviewSteps().flatMap(g => g.steps).find(st => st.subs.some(x => x.key === key || x.kids.some(k => k.key === key)));
  if (parent) {
    for (const x of parent.subs) {
      if (x.key === key) x.kids.forEach(k => both(k.key, on));
      else if (x.kids.some(k => k.key === key)) both(x.key, x.kids.every(k => s.has(k.key)));
    }
    both(parent.key, parent.subs.every(x => s.has(x.key)));
  }
  let day = "";
  try { const t = JSON.parse(PREF.get("review.ticks", "{}") || "{}"); if (t.at === (getSetting("last_review") || "")) day = t.day || ""; } catch (_) {}
  day = day || todayISO();
  PREF.set("review.ticks", JSON.stringify({at: getSetting("last_review") || "", done: [...s], day}));
  writeReviewTrackers(day, s);
  render();
}
