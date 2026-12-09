/* One project in the Report: its name on the first line, where it stands on
   the line under it. A finished one says when, and nothing more: how many
   steps it took is not the news. One still going shows how far it has come
   in the window, and what is left. */
function reportProjectRow(p) {
  const total = p.done + (p.todo || 0);
  const state = p.finished != null
    ? [el("span", {class: "say"}, el("span", {class: "projok", "aria-hidden": "true"}, "\u2713 "),
        "Finished" + (p.finished ? " " + humanDate(p.finished) : ""))]
    : [el("span", {class: "freshbar", style: "width:90px", "aria-hidden": "true"},
        el("i", {style: "width:" + (total ? Math.round(p.done / total * 100) : 0) + "%"})),
       el("span", {class: "say"}, p.done + " done \u00b7 " + p.todo + " to do")];
  return el("button", {class: "reprow projrow", onclick: () => openPageIn(p.space || V.space, p.path)},
    el("span", {class: "projtop"},
      el("span", {class: "what", translate: "no"}, p.title),
      p.org ? el("span", {class: "marks"}, el("span", {class: "chip"}, p.org)) : null),
    el("span", {class: "projsub"}, ...state));
}
