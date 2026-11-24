/* was: an old name of the same place (Journal is Today). absorbs: a place
   that became part of this one (Organisations, a reading of People, #509):
   it keeps a sidebar page's order, but hiding it never hides this one. */
function navIdOf(name, forHide = false) {
  const s = trim(plainTitle(String(name || ""))).toLowerCase();
  const it = navEntries().find(x => x.id === s || x.label.toLowerCase() === s || (x.was || []).some(w => w.toLowerCase() === s) ||
    (!forHide && (x.absorbs || []).some(w => w.toLowerCase() === s)));
  return it ? it.id : null;
}
