/* Asked every few seconds while the app is on screen: which pages changed in
   the served folder. Only those are read, so what an assistant or another
   device writes shows here within seconds (#406). Pages with unsaved work,
   and the line being typed, are left and asked about again. */
async function watchServer() {
  if (document.hidden || WATCHING || WIPING || V.syncing || document.querySelector(".modal")) return;
  WATCHING = true;
  try {
    for (const rec of [...LOADED.values()]) {
      const b = rec.backend;
      if (!b || b.kind !== "http" || !b.changes || rec.hold || !rec.base) continue;
      const w = WATCHED.get(b) || {at: null, names: null, later: new Set()};
      if (w.off) continue;
      let got;
      try { got = await b.changes(w.at); } catch (_) { continue; }   // not reached: the same question next time
      if (!got) { WATCHED.set(b, {off: true}); continue; }            // a serve.py from before this
      const paths = new Set([...w.later, ...got.changed.filter(p => /\.md$/i.test(p) && !syncCopyOf(p))]);
      let gone = [];
      try {
        if (w.names !== null && got.names !== w.names) {
          const there = new Set(await b.names());
          gone = [...rec.base.keys()].filter(p => !there.has(p) && rec.pages.has(p));
          // Many at once is a folder that went away, which the full read asks about.
          if (gone.length > 20 || gone.length >= there.size) gone = [];
        }
        const typing = typingPath(rec.name);
        const later = new Set([...paths].filter(p => rec.dirty.has(p) || rec.removed.has(p) || p === typing || stillLoading(rec, p)));
        const changed = paths.size || gone.length ? await takeSiblingSaves(rec, [...paths].filter(p => !later.has(p)), gone) : 0;
        WATCHED.set(b, {at: got.at, names: got.names, later});
        // The quick add box keeps the caret all day: an empty one is no reason to wait.
        if (changed && !busyEditing() && !SPACE_TRANSITION) { RENDER_OWED = false; render(); }
      } catch (_) {}                                                  // half way: the same question next time
    }
  } finally { WATCHING = false; }
}
