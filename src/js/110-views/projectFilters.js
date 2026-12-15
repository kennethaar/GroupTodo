/* #503 The filters of Projects, opened in place under the bar: Area,
   Organisation, Person, then Sort. A row shows the eight values used most,
   then More… for the rest. Picking one again takes it off. */
function projectFilters(every, area, person, psort) {
  const used = vals => {
    const n = new Map();
    for (const v of vals) n.set(v, (n.get(v) || 0) + 1);
    return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([v]) => v);
  };
  const row = (key, label, vals, cur, pick) => {
    if (!vals.length) return null;
    const cut = !PROJ_FILTERS.more.has(key) && vals.length > 8;
    const shown = cut ? vals.slice(0, 8) : vals.slice();
    if (cur && !shown.includes(cur)) shown.push(cur);
    return el("div", {class: "pfrow"}, el("span", {class: "k"}, label), el("div", {class: "opts"},
      ...shown.map(v => el("button", {class: "fchip", "aria-pressed": String(cur === v), onclick: () => pick(cur === v ? "" : v)}, v)),
      cut ? el("button", {class: "textbtn", onclick: () => { PROJ_FILTERS.more.add(key); render(); }}, "More… (" + (vals.length - 8) + ")") : null));
  };
  const org = state.org || "";
  return el("div", {class: "pfilters"},
    row("area", "Area", used(every.map(areaOfRow).filter(Boolean)), area.cur, v => area.set(v)),
    row("org", "Organisation", used(every.flatMap(projectOrgs)), org, v => go("projects", {org: v || null})),
    row("person", "Person", used(every.flatMap(projectPeople)), person, v => { PREF.set("projects.person", v); render(); }),
    el("div", {class: "pfrow"}, el("span", {class: "k"}, "Sort"), el("div", {class: "opts"},
      ...psort.opts.map(([k, w]) => el("button", {class: "fchip", "aria-pressed": String(psort.sort === k), onclick: () => psort.set(k)}, w)))));
}
