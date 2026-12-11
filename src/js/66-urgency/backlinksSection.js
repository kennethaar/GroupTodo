function backlinksSection(path) {
  const all = backlinksTo(path);
  if (!all || !all.length) return null;
  /* Hide done (#321), the page's own filter on what links here, with its own
     switch: a hit on a closed line, or under one, goes with what is under it. */
  const closedHit = h => isClosedLine(h.block) || (h.trail || []).some(isClosedLine);
  const closed = all.reduce((n, h) => n + (closedHit(h) ? 1 : closedLineCount(h.block.children)), 0);
  const hideDone = closed > 0 && doneHidden(path, "links");
  const hits = hideDone ? all.filter(h => !closedHit(h)) : all;
  const space = V.space;
  const card = el("div", {class: "card"});
  for (const h of hits) {
    /* The lines are the page's own lines (#425). The page the link sits on is
       a quiet eyebrow over them, which opens that page at the line; while the
       caret is in a line, it turns into a warning that says which page is
       being changed. A click on a line's words opens that page too (#453):
       writing here is for the keyboard, and a link, tick or chip still does
       its own thing. */
    const title = pageTitle(h.path);
    const open = e => { e.preventDefault(); e.stopPropagation(); jumpToSourceNode(h.path, h.block); };
    const hasSel = () => {
      const sel = window.getSelection && window.getSelection();
      return !!(sel && !sel.isCollapsed && trim(sel.toString()));
    };
    // Keep the caret in the line while focused, so clicking Open still works (#453);
    // otherwise allow selecting across headings and lines (#564).
    const keep = e => { if (e.button === 0 && e.currentTarget.closest(".backlink-entry")?.contains(document.activeElement)) e.preventDefault(); };
    const openSrc = e => { if (hasSel()) return; open(e); };
    // Plain click on a line's words opens its page (#453); drag-select keeps the selection to copy (#564).
    const onWords = e => {
      if (e.button !== 0 || e.target.closest("[data-link], [data-bref], a[href], img.asset, .pdf-fold, button")) return false;
      const txt = e.target.closest(".txt");
      return !!txt && txt !== document.activeElement;
    };
    let down = null;
    const restoreCe = () => { if (down && down.ce) { down.ce.contentEditable = "true"; down.ce = null; } };
    const subtree = el("div", {class: "backlink-subtree"}, backlinkWithTrail(h, hideDone));
    subtree.addEventListener("mousedown", e => {
      down = null;
      if (!onWords(e)) return;
      const txt = e.target.closest(".txt");
      down = {x: e.clientX, y: e.clientY, ce: txt && txt.isContentEditable ? txt : null};
      if (down.ce) {
        down.ce.contentEditable = "false";
        window.addEventListener("mouseup", () => setTimeout(restoreCe, 0), {once: true});
      }
      e.stopPropagation();
    }, true);
    subtree.addEventListener("click", e => {
      const d = down; down = null;
      if (d && d.ce) { d.ce.contentEditable = "true"; d.ce = null; }
      const dragged = d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4;
      if (hasSel() || dragged) { e.stopPropagation(); return; }
      if (d || onWords(e)) open(e);
    }, true);
    const isProj = !isHorizonPage(h.path) && !!statusDirOf(h.path);
    const pm = isProj ? (PROJ_STATUS_META[projectVisualState(h.path)] || PROJ_STATUS_META["1"]) : null;
    card.append(el("div", {class: "backlink-entry"},
      el("button", {class: "bl-src" + (pm ? " wikilink proj " + pm.cls : ""),
        title: "Open " + title + (pm ? " \u00B7 " + pm.label : "") + " at this line", onmousedown: keep, onclick: openSrc},
        el("span", {class: "bl-warn"}, "Editing: \""), title, el("span", {class: "bl-open"}, "\" · Open")),
      subtree
    ));
  }
  /* Folded under its heading until you open it. Opening or folding it once
     holds for every page, across reloads. */
  const key = "backlinks.open";
  const canCopy = linkedRefsToCopy(path).length > 0;
  return el("details", {class: "section quiet fold", style: "margin-top:36px;opacity:1",
      open: PREF.get(key, "0") === "1",
      ontoggle: e => PREF.set(key, e.currentTarget.open ? "1" : "0")},
    el("summary", {}, el("span", {}, "Linked References"), el("span", {class: "n"}, String(hits.length)),
      canCopy ? el("button", {type: "button", class: "lr-copy", title: "Copy linked references to the bottom of this page",
        onclick: e => { e.preventDefault(); e.stopPropagation(); copyLinkedRefs(path); }}, "Copy into page") : null),
    closed ? fbar(switchBtn("Hide done", hideDone, () => setDoneHidden(path, "links", !hideDone, space), closed)) : null,
    hits.length ? card : null);
}
