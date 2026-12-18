/* The imported folder becomes an area of its own, shown beside the rest, and
   named what the folder says it is called. Nothing came of the pick: the area
   made for it is taken away again. */
async function importOpenHere(app) {
  let n = Spaces.list.length + 1;
  while (Spaces.get("Area " + n)) n++;
  const made = await createSpace("Area " + n, "local");
  if (!made) return;
  made.placeholder = true;
  await Spaces.save();
  const got = await assignSpaceFolder(made.name, {join: true, returning: true});
  if (!got) { await Spaces.remove(made.name); return; }
  const name = made.name;           // renamed in place to what the folder calls itself
  gsDid("import");
  setVisibleSpaces([...new Set([...visibleSpaces(), name])]);
  ensureVisibleLoaded();
  modal({
    center: true, title: "Your notes are in",
    body: el("div", {}, "They are in a new area, “" + name + "”. Your list is still where it was."),
    foot: [el("div", {style: "flex:1"}), el("button", {class: "btn primary", onclick: () => { closeModal(); render(); bugTip(true); }}, "OK")],
  });
}
