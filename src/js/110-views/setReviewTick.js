function setReviewTick(key, on) {
  const s = reviewTicks();
  if (on) s.add(key); else s.delete(key);
  // A substep's step is done when all its substeps are, and not while one is left (#539).
  const parent = reviewSteps().flatMap(g => g.steps).find(st => st.subs.some(x => x.key === key));
  if (parent) { if (parent.subs.every(x => s.has(x.key))) s.add(parent.key); else s.delete(parent.key); }
  let day = "";
  try { const t = JSON.parse(PREF.get("review.ticks", "{}") || "{}"); if (t.at === (getSetting("last_review") || "")) day = t.day || ""; } catch (_) {}
  day = day || todayISO();
  PREF.set("review.ticks", JSON.stringify({at: getSetting("last_review") || "", done: [...s], day}));
  writeReviewTrackers(day, s);
  render();
}
