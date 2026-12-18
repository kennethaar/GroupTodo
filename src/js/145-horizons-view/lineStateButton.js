/* The tick on an embedded or queried line, acting the same as a row's. */
function lineStateButton(space, path, b) {
  return holdable(el("button", {class: "tick", data: {state: b.state},
    title: b.state === "DONE" ? "Done. Click to undo, or press and hold for more" : "Mark done, or press and hold for more"}, ...tickParts(b.state, b)),
    () => inSpace(space, () => tapTaskState(path, b)), () => lineStateMenu(path, b, space, false));
}
