/* Compact review dialog for first-name people and lookalike orgs created by
   Plan it with an AI: pick an existing page to merge into, type a full name
   to rename, or keep as-is, all with one Undo (#562). */
function openPlanNameMatch(space, items) {
  const live = inSpace(space, () => items.filter(it => getPage(it.path)));
  if (!live.length) { notify("Nothing left to match."); return; }
  const picks = new Map();
  const body = el("div", {});
  for (const it of live) {
    const state = {target: null, rename: ""};
    picks.set(it.path, state);
    const pills = [];
    const paint = () => {
      for (const [btn, val] of pills) {
        const on = !trim(state.rename) && state.target === val;
        btn.className = "btn " + (on ? "primary" : "ghost");
        btn.style.fontSize = "12.5px";
        btn.style.padding = "3px 10px";
      }
    };
    const inp = el("input", {type: "text", placeholder: it.kind === "person" ? "Or enter full name…" : "Or enter full org name…",
      style: "width:100%;margin-top:6px;font-size:13px"});
    inp.addEventListener("input", () => { state.rename = trim(inp.value); if (state.rename) state.target = null; paint(); });
    const chips = el("div", {style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"});
    for (const c of it.candidates) {
      const b = el("button", {type: "button", onclick: () => { state.target = c.path; state.rename = ""; inp.value = ""; paint(); }}, c.name);
      pills.push([b, c.path]);
      chips.append(b);
    }
    const keep = el("button", {type: "button", onclick: () => { state.target = null; state.rename = ""; inp.value = ""; paint(); }}, "Keep as " + it.name);
    pills.push([keep, null]);
    chips.append(keep);
    paint();
    body.append(el("div", {style: "padding:8px 0;border-top:1px solid var(--border)"},
      el("div", {style: "font-weight:600;font-size:14px"}, it.name),
      chips, inp));
  }
  if (body.firstChild) body.firstChild.style.borderTop = "none";
  modal({
    center: true, title: "Match names",
    body,
    foot: [
      el("button", {class: "btn ghost", onclick: closeModal}, "Skip"),
      el("button", {class: "btn primary", onclick: () => {
        const snaps = new Map(), createdPaths = [];
        let changed = 0;
        inSpace(space, () => {
          const allSnap = () => {
            if (snaps.size) return;
            for (const [p, pg] of V.pages) snaps.set(p, serializePage(pg));
          };
          NOTIFY_MUTE++;
          try {
            for (const it of live) {
              const st = picks.get(it.path);
              if (!st || !getPage(it.path)) continue;
              if (st.target && getPage(st.target)) {
                allSnap();
                mergePageInto(it.path, st.target, {undo: false});
                changed++;
              } else if (st.rename && st.rename.toLowerCase() !== it.name.toLowerCase()) {
                allSnap();
                const dir = it.kind === "person" ? DIRS.people : DIRS.orgs;
                const pfx = it.kind === "person" ? "p/" : "o/";
                const want = join(dir, slugify(st.rename) + ".md");
                const existing = findExistingPage(pfx + st.rename);
                if (existing && existing !== it.path) {
                  mergePageInto(it.path, existing, {undo: false});
                } else {
                  const oldRef = pageRef(it.path), oldBase = baseName(it.path);
                  moveFile(it.path, want);
                  createdPaths.push(want);
                  const pg = getPage(want);
                  if (pg) { pg.props.title = st.rename; touch(want); }
                  const newRef = pageRef(want);
                  rewriteLinksEverywhere(oldRef, newRef);
                  if (oldBase !== baseName(want) || oldRef !== oldBase) rewriteLinksEverywhere(oldBase, newRef);
                }
                changed++;
              }
            }
          } finally { NOTIFY_MUTE--; }
          if (changed) { clearMemo(); render(); }
        });
        if (changed) {
          pushUndo({run: () => inSpace(space, () => {
            for (const p of createdPaths) if (!snaps.has(p) && V.pages.has(p)) removePage(p);
            for (const [p, txt] of snaps) { putPage(p, parsePage(txt)); V.removed.delete(p); dropTombstone(p); touchHere(p); }
            clearMemo(); render();
            notify("Put back as it was.");
            return true;
          })});
          notify("Updated " + changed + (changed === 1 ? " name." : " names.") + " Ctrl+Z takes it back.");
        }
        closeModal();
      }}, "Apply"),
    ],
  });
}
