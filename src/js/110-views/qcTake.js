// Quick's answers (#523): note, todo, or skip to the back of the deck.
function qcTake(what) {
  const r = CL.shown;
  if (!r) return;
  CL.editing = null;
  if (what === "skip") { clSkip(r); return; }
  // The line and every line under it as notes (#523).
  if (what === "all") { if (CL.allAns) clAnswer(r, CL.allAns); return; }
  const ans = CL_ANSWERS.find(a => a.label === (what === "todo" ? "To do" : "Leave it as a note"));
  const up = what === "todo" && qcProjectUp(r.path, r.block);
  if (!up) { clAnswer(r, ans); return; }
  /* The second to do under one line: that line is a project now, with them
     as its actions, and Review projects asks about it first (#531). */
  const name = bareLineName(up);
  let made = null;
  clAnswer(r, {...ans, label: "To do, and “" + name + "” is a project now", run: (path, b) => {
    ans.run(path, b);
    made = createProjectPage(name);
    insertMakeLink(path, up, pageRef(made));
    const list = JSON.parse(PREF.get("clarify.newproj", "") || "[]");
    if (!list.includes(made)) PREF.set("clarify.newproj", JSON.stringify(list.concat(made)));
  }});
  const u = CL.undos[CL.undos.length - 1];
  if (u && made) u.made = made;
}
