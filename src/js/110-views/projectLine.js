/* #503 A project in Projects, on one line: its name, then its next action,
   then only what is wrong with it -- late work, no next action, a review
   gone stale -- and done of all. Fifty projects are a short scroll, so every
   active one stays in sight. The card with its fields and faces is still
   what an area's or a person's page shows (projectRow); here a click opens
   the same preview. In All and Done the row says which status it is in. */
function projectLine(r) {
  const n = projectNeeds(r);
  const title = rowTitle(r);
  const st = r._held ? "hold" : n.code;
  const pm = PROJ_STATUS_META[st] || PROJ_STATUS_META["1"];
  const chips = [
    r._all ? el("span", {class: "chip fst " + (PROJ_STATUS_META[n.code] || pm).cls}, (PROJ_STATUS_META[n.code] || pm).glyph + " " + STATUS_LABEL[n.code]) : null,
    r._held ? el("button", {class: "chip b fst ps-hold", title: "Change the day, or bring it back now",
      onclick: e => { e.stopPropagation(); inSpace(r.space, () => openProjectHold(r.path)); }}, pm.glyph + " " + holdArrow(r._held)) : null,
    n.late ? el("span", {class: "chip late"}, n.late + " late")
      : n.pastDeadline ? el("span", {class: "chip late", title: "Past its deadline"}, "Late") : null,
    n.noNext ? el("span", {class: "chip wt"}, "No next action") : null,
    n.staleWeeks ? el("span", {class: "chip quiet", title: "Not reviewed for " + n.staleWeeks + " weeks"}, n.staleWeeks + " weeks unreviewed") : null,
    spaceTag(r.space),
  ].filter(Boolean);
  const open = () => previewPage(r.space, r.path);
  return el("div", {class: "task pline " + pm.cls, onclick: e => { if (!e.target.closest("[data-link], button")) open(); }},
    el("div", {class: "t-body"},
      el("button", {class: "textbtn pname", title: title, onclick: e => { e.stopPropagation(); open(); }}, title),
      n.next ? el("span", {class: "pnext"}, svgIcon(ICON.next), " ", plainTitle(n.next.title)) : null),
    chips.length ? el("div", {class: "pline-r"}, ...chips) : null,
    n.total ? el("span", {class: "frac", title: n.done + " of " + n.total + " done"}, n.done + "/" + n.total) : null);
}
