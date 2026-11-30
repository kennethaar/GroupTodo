/* The Repeats dialog for one line: from its ↻ chip, Alt+R or Custom… */
function openLineRepeat(path, block) {
  const chore = isChoreBlock(block);
  openRecurrenceDialog({title: "Repeats", spec: repeatOf(block), ask: chore ? choreAsks(block) : undefined, onSave: ({spec, ask}) => {
    flyMakeTask(path, block);
    // A chore's exception (#536): again:: ask, or nothing.
    if (ask === true) setBlockProp(block, "again", "ask");
    else if (ask === false) for (const key of Object.keys(block.props)) if (key.toLowerCase() === "again") delete block.props[key];
    if (spec) setBlockProp(block, REPEAT_PROP, spec);
    else for (const key of Object.keys(block.props)) if (key.toLowerCase() === REPEAT_PROP) delete block.props[key];
    touch(path); render();
  }});
}
