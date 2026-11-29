/* ============================================================
   142_ONBOARDING -- one welcome screen (#540)
   ============================================================ */
/* A name, then four ways in. Nothing else is asked up front: the folder
   waits until there is something to keep (gsFolderBar), and the app is
   learnt page by page (gsDraw). A baked invite or an invite file answers the
   question by itself, and never reaches this screen. */
function openOnboarding() {
  const who = onboardNameField();
  const ways = [
    ["Start my own list", "Write first. Choose a folder later.", () => startOwnList()],
    ["Open a folder I was sent", "A shared folder, an invite or a vault file.", () => openOnboardJoin()],
    ["Pick up where I left off", "Used GroupToDo on another computer or web address.", () => openOnboardBack()],
    ["Bring notes from another app", "Obsidian, Logseq, WorkFlowy or Dynalist.", () => startOwnList({importing: true})],
  ];
  const take = i => { who.keep(); closeModal(); ways[i][2](); };
  modal({
    center: true, title: "Welcome to GroupToDo",
    body: el("div", {},
      /* With no storage the answers cannot be remembered either, so this
         screen is what every reload opens on until the file is saved. */
      CAP.persist === "memory" ? el("div", {class: "field", style: "color:var(--warn);font-size:12.5px;line-height:1.55"},
        "This browser stores nothing for this page, so none of it survives closing " +
        "the tab - this screen included. Use Vault & sync → Save vault file before " +
        "you go.") : null,
      who.field,
      el("div", {class: "field", style: "margin-bottom:4px"}, el("label", {}, "How are you starting?")),
      ...ways.map(([title, blurb], i) => el("button", {class: "pick" + (i ? "" : " main"), onclick: () => take(i)},
        el("span", {class: "k"}, String(i + 1)),
        el("span", {}, el("b", {}, title), el("br"),
          el("span", {style: "color:var(--fg3);font-size:12.5px"}, blurb))))),
    // The name box holds the focus, so its keys are its own.
    onKey: e => {
      if (e.target?.closest?.("input, textarea")) return false;
      const i = "1234".indexOf(e.key);
      if (i < 0 || e.key.length !== 1) return false;
      take(i);
      return true;
    },
    onClose: who.keep,
  });
  setTimeout(() => who.input.focus(), 30);
}
