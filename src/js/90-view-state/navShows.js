/* #496 a place with when: shows the first time it has something in it, and
   stays from then on (P19): a list you emptied does not vanish under you.
   What shows on the first run of this version is taken as seen without a
   word, so an existing user loses nothing and is told nothing. A place that
   arrives later is new: it says why (navSay) until that is put away. */
function navShows(it) {
  if (!it.when) return true;
  // The review comes when it is due and goes when it is done (#450): it passes through.
  if (it.passing) return it.when();
  const seen = navList("nav.seen");
  if (seen.includes(it.id)) return true;
  if (!it.when()) return false;
  const quiet = PREF.get("nav.seen", null) == null;
  PREF.set("nav.seen", JSON.stringify([...seen, it.id]));
  if (!quiet && it.why) PREF.set("nav.new", JSON.stringify([...navList("nav.new"), it.id]));
  return true;
}
