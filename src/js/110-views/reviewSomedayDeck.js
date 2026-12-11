/* The review's someday step (#508): what is on Someday/Maybe, then what is
   on hold with no date (all); left is what was not looked at this week,
   the longest unlooked first, the ones passed by with Skip this one last.
   On hold until a day is left out: it comes back by itself. */
function reviewSomedayDeck() {
  const week = solWeek(), key = r => r.space + "|" + r.path;
  const looked = r => (dateIn(inS(r, () => getPage(r.path)?.props?.reviewed) || "") || "") >= week;
  const idle = (a, b) => (solIdle(b) ?? 1e6) - (solIdle(a) ?? 1e6);
  const held = ["1", "2", "3"].flatMap(visibleProjects).filter(solOpenHold);
  const some = visibleProjects("2").filter(r => !solOpenHold(r));
  const left = some.filter(r => !looked(r)).sort(idle).concat(held.filter(r => !looked(r)).sort(idle));
  return {all: some.concat(held), left: left.filter(r => !REVIEW_PSKIP.has(key(r))).concat(left.filter(r => REVIEW_PSKIP.has(key(r))))};
}
