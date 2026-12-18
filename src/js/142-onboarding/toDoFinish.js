/* Add: the lists go in, and a message says where. It stays until it is
   dealt with (P19), with Undo. */
function toDoFinish(r, st, parts) {
  closeModal();
  const did = toDoWrite(r, st);
  gsDid("import");
  clearMemo(); render();
  const t = el("div", {class: "toast"},
    el("span", {}, "Added " + toDoPl(r.lists.length, "list", "lists") + ": " + parts.join(", ") + "."),
    el("button", {class: "act", onclick: () => { t.remove(); toDoUndo(did); notify("Taken out again."); }}, "Undo"),
    el("button", {class: "act", onclick: () => { t.remove(); bugReport(); }}, "Report a problem"),
    el("button", {class: "x", "aria-label": "Close", onclick: () => t.remove()}, "✕"));
  $("#toasts").append(t);
  bugTip(true);
}
