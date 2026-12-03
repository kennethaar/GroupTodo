/* The talk as Impress slides (#543): each run of clicks on one slide is a
   slide of the file, in the order Present walks them, so a slide you come
   back to after a bullet's own lines is there again. `move` is how Present
   brings it in. A line hidden with Hide in Present that has lines of its own
   is a slide marked hidden, where it would come; a hidden single bullet
   cannot be hidden alone in Impress and is counted in `left`. */
function slideExportRuns(path, root = null) {
  const {steps, broken} = deckSteps(path, root, false);
  const page = getPage(path);
  const tops = root ? root.children || [] : page?.blocks || [];
  // Hidden lines, as Present finds them: not under a task line, and not under another hidden line.
  const hid = [];
  let left = 0;
  const walk = list => {
    for (const b of list || []) {
      if (b.state) continue;
      if (/^_\s/.test(b.title || "")) {
        if ((b.children || []).some(k => !k.state && slideWords(k))) hid.push(b); else if (slideWords(b)) left++;
        continue;
      }
      walk(b.children);
    }
  };
  walk(tops);
  const under = (line, top) => { for (let b = line; b; b = b._parent) if (b === top) return true; return false; };
  const lineOf = st => st.k ? st.s.parts[st.k - 1] : st.s.block;
  const all = steps.map(st => ({...st, hidden: false}));
  for (const b of hid) {
    const sibs = b._parent ? b._parent.children : tops;
    const before = sibs.slice(0, sibs.indexOf(b)).reverse().find(x => !x.state && !/^_\s/.test(x.title || ""));
    // After the line before it and all of its own lines; first under its parent, after the parent's title.
    let at = -1;
    // A table's rows are no lines of the outline: its slide's own line says where it is.
    const lines = st => [st.s.block, lineOf(st)].filter(l => l && typeof l === "object" && "children" in l);
    all.forEach((st, i) => {
      if (before ? lines(st).some(l => under(l, before)) : (b._parent ? lines(st).some(l => under(l, b._parent)) : i === 0)) at = i;
    });
    const own = deckSteps(path, {...b, title: (b.title || "").replace(/^_\s+/, "")}, false).steps.map(st => ({...st, hidden: true}));
    all.splice(at + 1, 0, ...own);
  }
  const runs = [];
  let prev = null;
  for (const st of all) {
    const run = runs.at(-1);
    if (run && run.s === st.s && st.k === run.k1 + 1) { run.k1 = st.k; prev = st; continue; }
    // As presentGo: into a bullet's lines, back out, up from the page's title, else the next one comes up from below.
    const move = !prev ? "" : st.s.up === prev.s ? "zoomin" : prev.s.up === st.s ? "zoomout"
      : !prev.s.block && !prev.k && !["table", "map"].includes(prev.s.layout) ? "rise" : "down";
    runs.push({s: st.s, k0: st.k, k1: st.k, move, hidden: st.hidden});
    prev = st;
  }
  return {runs, left, broken};
}
