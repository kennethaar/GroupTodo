/* #499 Quiet state word beside a round tick: only for Doing, Waiting, On hold,
   or a custom task-type stage (e.g. Ordered). Plain To do, Done and Cancelled
   stay symbols only. */
function stateWord(st, block, opts = {}) {
  const stage = block && stageLabel(block);
  if (stage) return el("span", {class: "stword stage", title: stage + " (counts as " + (CORE_WORD[st] || st) + ")"}, stage);
  if (st === "DOING") return el("span", {class: "stword doing"}, "Doing");
  if (st === "WAIT" && !opts.hideWait) return el("span", {class: "stword wait"}, "Waiting");
  if (st === "HOLD") return el("span", {class: "stword hold"}, "On hold");
  return null;
}
