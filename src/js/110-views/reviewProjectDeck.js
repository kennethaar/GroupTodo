/* The review's projects (#508): every active project not on hold (all), and
   those not yet reviewed this week (left): new ones from Clarify first, then
   the longest unreviewed, the ones passed by with Skip this one last. */
function reviewProjectDeck() {
  const fresh = JSON.parse(PREF.get("clarify.newproj", "") || "[]"), week = solWeek();
  const isNew = r => fresh.includes(r.path), key = r => r.space + "|" + r.path;
  const all = visibleProjects("1").filter(r => !solHeld(r));
  const left = all.filter(r => isNew(r) || (dateIn(inS(r, () => getPage(r.path)?.props?.reviewed) || "") || "") < week)
    .sort((a, b) => (isNew(b) - isNew(a)) || ((solIdle(b) ?? 1e6) - (solIdle(a) ?? 1e6)));
  return {all, left: left.filter(r => !REVIEW_PSKIP.has(key(r))).concat(left.filter(r => REVIEW_PSKIP.has(key(r))))};
}
