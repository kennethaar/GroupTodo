/* What is on in Your toolkit, on this device (#497). The first time it is
   asked once the vault is read, a vault already in use gets everything on,
   so nothing anyone uses goes away; a fresh start gets Lists alone. Book is
   on where there is one. Until the vault is read, everything shows and
   nothing is decided: a folder still coming in is not a fresh start. */
function kitState() {
  let k = null;
  try { k = JSON.parse(PREF.get("kit", "null")); } catch { k = null; }
  if (k && typeof k === "object") return k;
  const ready = typeof INIT_DONE !== "undefined" && INIT_DONE && V.loaded && !LOADING.size;
  if (!ready) return {organise: true, outline: true, present: true, book: true};
  const inUse = !!PREF.get("onboarded") ||
    allPages(p => ["project", "person", "area", "org"].includes(pageKind(p))).length > 3 ||
    allPages(p => !isJournalPath(p)).length > 25;
  // Book is left unsaid: until you turn it on or off, a vault with a book has it.
  k = {organise: inUse, outline: inUse, present: inUse};
  PREF.set("kit", JSON.stringify(k));
  return k;
}
