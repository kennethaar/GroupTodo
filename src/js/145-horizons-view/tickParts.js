/* A task's state on a line of text: a square in the state's colour with the
   state in small letters inside -- to do too, since a task type's stages are
   told apart by it. A stage is said in its own words. */
function tickParts(st, block) {
  const stage = block && stageLabel(block);
  // A long stage name is cut short to the square's width; hovering says it all.
  /* #499 one look for one thing: a plain to do (or done) is the round tick in
     every view; a word only for Doing, Waiting and the like, and for a stage. */
  const plain = !stage && (st === "TODO" || st === "DONE");
  return [el("span", {class: "t-state " + st + (plain ? " plain" : ""), title: stage || null}, stage || CORE_WORD[st] || st)];
}
