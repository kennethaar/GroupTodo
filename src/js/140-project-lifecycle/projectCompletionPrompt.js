/* The last open action of a project was just closed. A project with no next
   action drops out of sight, so this asks what happens to it -- in a toast
   that stays until answered or closed, not a dialog: it often comes while
   working down a list (the weekly review's Waiting for), and the project
   still says "No next action" in Projects if it is closed unanswered.
   Buttons only on screen; each also has its first letter as a key, for
   whoever is in the toast (in the tooltip, never as a badge). A tick made
   with a key puts the focus there; a click or tap leaves it where it was. */
function projectCompletionPrompt(path) {
  // Ticked with a key: the answer is a key away too, so the first button takes the focus.
  const byKey = /^key/.test((window.event && window.event.type) || "");
  const space = V.space, name = pageTitle(path);
  for (const old of document.querySelectorAll(".toast.lastaction"))
    if (old.dataset.path === path) old.remove();
  let t = null;
  const go = fn => () => {
    if (t) t.remove();
    inSpace(space, () => {
      if (!V.pages.has(path)) { notify(name + " has moved since, so it was left as it is.", "warn"); return; }
      fn();
    });
  };
  const choices = [
    ["a", "Add a next action", "primary", go(() => openAddNextAction(path))],
    ["d", "Done: move to " + STATUS_LABEL["0"], "ghost", go(() => setProjectStatus(path, "0"))],
    ["n", "Not now: move to " + STATUS_LABEL["2"], "ghost", go(() => setProjectStatus(path, "2"))],
    ["l", "Let it go: move to " + STATUS_LABEL["-"], "ghost", go(() => setProjectStatus(path, "-"))],
  ];
  const btn = ([key, label, kind, run]) => el("button", {class: "btn " + kind, onclick: run,
    title: label + " (" + key.toUpperCase() + ")", "aria-keyshortcuts": key.toUpperCase()}, label);
  const open = ["o", "Open the project", "", go(() => openPage(path))];
  const body = el("div", {class: "lastacts"},
    ...choices.map(btn),
    el("button", {class: "lastopen", onclick: open[3], title: "Open the project (O)", "aria-keyshortcuts": "O"}, "Open the project ›"));
  nudgeToast({title: name + ": no next action", body, stay: true, kind: "lastaction"});
  t = body.closest(".toast");
  if (!t) return;
  t.dataset.path = path;
  if (byKey) t.querySelector(".btn.primary").focus();
  t.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); t.remove(); return; }
    const hit = [...choices, open].find(c => c[0] === e.key.toLowerCase());
    if (hit) { e.preventDefault(); e.stopPropagation(); hit[3](); }
  });
}
