function captureFromBox(input) {
  const raw = input.value;
  if (!trim(raw)) return;
  input.value = "";
  const made = captureLine(raw);
  render();
  if (!made) return;
  const where = multiSpace() ? " in " + Spaces.active : "";
  const undo = {label: "Undo", run: () => {
    const page = getPage(made.path);
    if (page && removeBlockFrom(page, made.block)) { touch(made.path); render(); }
  }};
  if (!made.when.length && !made.who) notify("Added to today's page" + where + ".", "info", undo);
  capturedSay(made);
}
