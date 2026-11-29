/* The folder is asked once there is something to keep: 5 lines on the
   Journal while the list lives only in this browser. Later is for good. */
function gsFolderBar() {
  if (state.view !== "today" || !CAP.dirPicker) return null;
  if (PREF.get("folder.ask", "") !== "1" || PREF.get("folder.later", "") === "1") return null;
  if (V.backend && (V.backend.kind === "fs" || V.backend.kind === "http")) return null;
  let n = 0;
  for (const [path, page] of V.pages) {
    if (!isJournalPath(path)) continue;
    walkBlocks(page.blocks || [], b => { if (trim(b.title || "")) n++; });
    if (n >= 5) break;
  }
  if (n < 5) return null;
  return el("div", {class: "gsfolder", role: "region", "aria-label": "Where your list is kept"},
    el("span", {}, "Your list is only in this browser."),
    el("button", {class: "btn sm primary", type: "button", onclick: async () => {
      if (await assignSpaceFolder(Spaces.active, {join: true})) PREF.set("folder.ask", "");
      render();
    }}, "Choose a folder"),
    el("button", {class: "btn sm ghost", type: "button", onclick: () => { PREF.set("folder.later", "1"); render(); }}, "Later"));
}
