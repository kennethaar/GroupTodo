function calHome() {
  const names = Spaces.list.map(s => s.name);
  const mine = names.filter(n => LOADED.has(n) && !calAreaShared(n));
  /* The area chosen before, or the one the links went into, stays your own
     area while it is not read in yet: only areas on screen are read in at
     start, and the area on screen must not take the meetings instead (#218).
     Sync reads it in and checks again that it is yours alone. */
  const chosen = n => names.includes(n) && (LOADED.has(n) ? mine.includes(n) : !calAreaShared(n));
  const saved = PREF.get(CAL_HOME_KEY, "");
  if (chosen(saved)) return saved;
  const before = calFeeds().map(f => f.space).find(chosen);
  if (before) return before;
  if (mine.includes(Spaces.active)) return Spaces.active;
  return mine.find(n => /priv/i.test(n)) || mine[0] || (names.includes(Spaces.active) ? Spaces.active : "");
}
