/* Takes the newest answer back: its page as it was, and the line dealt again.
   Again and again, one answer at a time (#365). */
function clUndo() {
  const u = CL.undos.pop();
  CL.pending = null;
  if (!u || !V.pages.has(u.path)) { render(); return; }
  Object.assign(getPage(u.path), structuredClone(u.snap));
  touch(u.path);
  clSetDealt(u.dealt);
  // A project the answer made goes again (#531).
  if (u.made) {
    if (V.pages.has(u.made)) removePage(u.made);
    PREF.set("clarify.newproj", JSON.stringify(JSON.parse(PREF.get("clarify.newproj", "") || "[]").filter(x => x !== u.made)));
  }
  render();
  notify("Put \u201C" + u.title + "\u201D back.");
}
