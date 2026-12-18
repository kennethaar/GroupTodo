/* #576 the lists into the vault. A task is written as a captured line, so
   its words read as any line's do; a ★ is high priority, a due date its
   deadline (a project's too), notes its body. A project is named without its tag (a context
   belongs on what you do): its steps take the tag unless they have their
   own. A name already used gets "(2)". Returns what was made, for Undo. */
function toDoWrite(r, st) {
  const made = [], lines = [], ctxBefore = new Set(contextList().map(c => c.toLowerCase()));
  const add = (t, i, to, under, ctx) => {
    const c = toDoConv(t.title, st, i);
    const res = captureLine(c.text, Object.assign({due: t.due || null}, to, c.ctx ? {} : {context: ctx || undefined}));
    if (!res) return null;
    if (t.done) res.block.state = "DONE";
    if (t.star) setBlockProp(res.block, "priority", "H");
    if (t.notes) res.block.body = String(t.notes).split("\n");
    if (under) { const pg = getPage(res.path); pg.blocks.splice(pg.blocks.indexOf(res.block), 1); under.children.push(res.block); touch(res.path); }
    else lines.push(res);
    return res;
  };
  const taken = n => [...V.pages.keys()].some(k => baseName(k).toLowerCase() === slugify(n).toLowerCase());
  const project = (title, t, i, code) => {
    const base = String(title).replace(TODO_TAG, "").replace(/\s+/g, " ").trim();
    let name = base, n = 2;
    while (taken(name)) name = base + " (" + n++ + ")";
    let path = createProjectPage(name);
    made.push(path);
    if (t) {
      const tag = toDoTags(t.title).find(x => st.tags[i].has(x.toLowerCase()));
      t.steps.forEach(x => add(x, i, {path}, null, tag ? ctxSlug(tag) : null));
      if (t.notes) getPage(path).blocks.unshift(newBlock({title: String(t.notes).split("\n")[0], body: String(t.notes).split("\n").slice(1)}));
      if (t.star) getPage(path).props.priority = "H";
      if (t.due) getPage(path).props.deadline = "[[" + t.due + "]]";
      touch(path);
    }
    if (code) { setProjectStatus(path, code, {ask: false}); made[made.length - 1] = path = join(STATUS_DIRS[code], baseName(path) + ".md"); }
    return path;
  };
  r.lists.forEach((l, i) => {
    const b = st.pick[i], open = toDoOpen(l), done = st.withDone ? l.tasks.filter(t => t.done) : [];
    const ctx = b === "tasks" && st.ctx[i] ? ctxSlug(st.ctx[i]) : null;
    const withSteps = (t, to) => { const x = add(t, i, to, null, ctx); if (x) t.steps.forEach(s => add(s, i, {path: x.path}, x.block, ctx)); };
    if (b === "one") { const path = project(toDoBare(l.name)); [...open, ...done].forEach(t => withSteps(t, {path})); }
    else if (b === "tasks") [...open, ...done].forEach(t => withSteps(t, {}));
    else { open.forEach(t => project(t.title, t, i, b === "someday" ? "2" : null)); done.forEach(t => withSteps(t, {})); }
  });
  return {made, lines, ctxBefore};
}
