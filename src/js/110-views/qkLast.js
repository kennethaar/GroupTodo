// What the last Quick answer did, with the one way to take it back (#532).
function qkLast(kind) {
  const u = QK[kind].undos[QK[kind].undos.length - 1];
  return u ? el("div", {class: "cllast", role: "status"},
    svgIcon(ICON_CHECK), el("span", {translate: "no"}, " Last: “" + u.title + "” → " + u.label + " "),
    el("button", {class: "textbtn", title: "Backspace", onclick: () => qkUndo(kind)}, "Undo that")) : null;
}
