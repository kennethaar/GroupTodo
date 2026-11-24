/* The list goes to this device, for its order, and each loaded area's share
   of it to your person page there (#33). */
function setPins(list) {
  const before = pins().length;
  PREF.set("pins", JSON.stringify(list));
  // #496 the focus target is three to five pinned: said, never enforced.
  if (list.length > 5 && list.length > before) notify(list.length + " pinned – 3–5 keeps your focus.", "info");
  for (const space of new Set([V.space || "", ...LOADED.keys()]))
    inSpace(space, () => {
      if (writeAreaPins(list.filter(p => (p.space || "") === space).map(p => p.path)))
        PREF.set("pinsMoved:" + space, "1");
    });
  renderNav();
}
