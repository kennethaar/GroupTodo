/* What a list becomes: one Tab stop, the arrow keys move, a click picks. */
function toDoChips(label, value, pick) {
  const g = el("div", {class: "mst-chips", role: "radiogroup", "aria-label": label},
    ...TODO_BECOMES.map(([v, t]) => el("button", {type: "button", role: "radio", "aria-checked": String(value === v),
      tabindex: value === v ? "0" : "-1", class: "mst-chip" + (value === v ? " on" : ""), onclick: () => pick(v)}, t)));
  g.addEventListener("keydown", e => {
    const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
    if (!d) return;
    e.preventDefault();
    const n = TODO_BECOMES.length, i = (TODO_BECOMES.findIndex(([v]) => v === value) + d + n) % n;
    pick(TODO_BECOMES[i][0], true);
  });
  return g;
}
