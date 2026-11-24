/* Bring read To Do lists in (#498). picks: [{list, as}], as "list" (a
   project, pinned so it is one of your Lists), "project" or "area" (a
   responsibility). opts.completed brings done tasks in as done; otherwise
   they stay behind. opts.important keeps Important as #important. A task's
   steps are its sub-tasks, its notes a line under it, its due day its Due,
   its reminder its day and time. Nothing is read back from To Do, and nothing
   there changes. Returns {paths, tasks, lists}. */
function todoImport(picks, opts = {}) {
  const paths = [];
  let tasks = 0;
  for (const {list, as} of picks) {
    const blocks = [];
    for (const t of list.tasks) {
      if (t.done && !opts.completed) continue;
      const b = stampAuthor(newBlock({state: t.done ? "DONE" : "TODO",
        title: t.title + (t.important && opts.important !== false ? " #important" : ""), props: {}}));
      if (t.due) setDue(b, t.due, t.remind && t.remind.date === t.due ? t.remind.time || null : null);
      else if (t.remind && t.remind.date) setDue(b, t.remind.date, t.remind.time || null);
      b.children = [
        ...t.steps.map(s => stampAuthor(newBlock({state: "TODO", title: s, props: {}}))),
        ...(t.notes ? [newBlock({title: t.notes.replace(/\s*\n\s*/g, " "), props: {}}, false)] : []),
      ];
      blocks.push(b);
      tasks++;
    }
    let path = createProjectPage(list.name, blocks);
    if (getPage(path) && getPage(path).blocks !== blocks && blocks.length) {
      // A list already there by that name: the tasks join it.
      getPage(path).blocks.push(...blocks); touch(path);
    }
    if (as === "area") { projectToAreaAs(path, null); path = join(DIRS.areas, baseName(path) + ".md"); }
    if (as === "list") {
      const space = V.space || "";
      if (!pins().some(p => (p.space || "") === space && p.path === path)) setPins([...pins(), {space, path}]);
    }
    paths.push(path);
  }
  clearMemo();
  coachMark("add");
  return {paths, tasks, lists: picks.length};
}
