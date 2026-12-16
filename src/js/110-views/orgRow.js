/* #509 Organisation row (Krug B1): native clickable row body + quiet Page
   action, with non-overlapping owed and open task counts. */
function orgRow(x, opts = {}) {
  const meta = [];
  if (x.owes > 0) {
    const cls = x.oldest >= 14 ? "red" : (x.oldest >= 7 || x.waitLate) ? "amber" : "quiet";
    const ageText = x.oldest > 0 ? " · " + x.oldest + "d" : x.waitLate ? " · past due" : "";
    meta.push(el("span", {class: "age-pill " + cls}, "Owes you " + x.owes + ageText));
  }
  const bits = [];
  if (x.ps.length) bits.push(x.ps.length + (x.ps.length === 1 ? " project" : " projects"));
  const extraOpen = Math.max(0, x.open.length - x.owes);
  if (x.owes > 0) {
    if (extraOpen > 0) bits.push(extraOpen + (extraOpen === 1 ? " other task" : " other tasks"));
  } else if (x.open.length) {
    bits.push(x.open.length + (x.open.length === 1 ? " open task" : " open tasks"));
  }
  if (bits.length) meta.push(el("span", {class: "open-txt"}, bits.join(" · ")));

  const people = [...new Set(x.open.map(a => a.assignee).filter(Boolean))].slice(0, 4);
  if (people.length) {
    meta.push(el("span", {class: "avs", "aria-hidden": "true"}, ...people.map(n => avatarNode(n, 24))));
  }

  return el("div", {class: "prow task" + (opts.quiet ? " quiet-row" : "")},
    el("button", {
      type: "button", class: "prow-main",
      onclick: () => go("projects", {sub: "list", org: x.name}),
    },
      el("span", {class: "odot", "aria-hidden": "true"}, x.name[0]),
      el("span", {class: "pbody"},
        el("span", {class: "pname-line"},
          el("span", {class: "pname t-title"}, x.name),
          x.what ? el("span", {class: "porg"}, x.what) : null)),
      meta.length ? el("span", {class: "pmeta"}, ...meta) : null),
    el("div", {class: "pact"},
      el("button", {
        type: "button", class: "textbtn",
        onclick: () => previewPage(x.o.space, x.o.path),
      }, "Page")));
}
