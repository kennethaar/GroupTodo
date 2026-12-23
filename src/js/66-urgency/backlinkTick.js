/* The task row's tick, on a linked line: Done, or back to To do. It is the
   line's own control, so it never opens the page the line is on. */
function backlinkTick(path, block) {
  const space = V.space, done = block.state === "DONE";
  const stop = e => e.stopPropagation();
  return el("button", {class: "tick", data: {state: block.state},
    title: done ? "Done. Click to undo" : "Mark done",
    "aria-label": (done ? "Undo done: " : "Mark done: ") + bujoText(block.title),
    onkeydown: stop,
    onclick: e => {
      stop(e);
      tickTap(e.currentTarget, () => rowSetState({path, block, state: block.state, space},
        () => setBlockState(path, block, done ? "TODO" : "DONE"), false));
    }}, ...tickParts(block.state, block));
}
