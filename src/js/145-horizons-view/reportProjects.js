/* The Report read by project rather than by task: every project a task was
   finished in during the window, and every project finished in it. A finished
   one carries its day; the rest carry what was done and what is left. A
   cancelled project is neither finished nor still going, so it is left out,
   and so is a page that is not a project at all. With a person picked, only
   projects that person worked on are listed: closing a project is not work
   the files put a name to. */
function reportProjects(rows, win, space, who) {
  const by = new Map();
  const add = (s, path) => {
    const k = (s || "") + "|" + path;
    if (!by.has(k)) by.set(k, {space: s || "", path, done: 0, org: ""});
    return by.get(k);
  };
  for (const r of rows) if (r.projectPath) {
    const p = add(r.space, r.projectPath);
    p.done++;
    if (!p.org && r.org) p.org = r.org;
  }
  if (!who) for (const f of acrossSpaces(() => [...V.pages.keys()]
      .filter(path => statusDirOf(path) === "0" && !isArchived(path))
      .map(path => ({path, day: dateIn(String(getPage(path).props.completed || "")) || ""}))
      .filter(f => f.day >= win.from && f.day <= win.to)))
    if (!space || (f.space || "") === space) add(f.space, f.path);
  const out = [];
  for (const p of by.values()) inSpace(p.space || V.space, () => {
    const code = statusDirOf(p.path);
    if (!code || code === "-" || !V.pages.has(p.path)) return;
    p.title = pageTitle(p.path);
    p.org = p.org || orgOfPage(p.path);
    if (code === "0") p.finished = dateIn(String(getPage(p.path).props.completed || "")) || "";
    else p.todo = openOf(projectActions({space: p.space || V.space, path: p.path})).length;
    out.push(p);
  });
  const name = (a, b) => a.title.localeCompare(b.title);
  return {
    finished: out.filter(p => p.finished != null).sort((a, b) => b.finished.localeCompare(a.finished) || name(a, b)),
    going: out.filter(p => p.finished == null).sort((a, b) => b.done - a.done || name(a, b)),
  };
}
