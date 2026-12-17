/* ============================================================
   145_HORIZONS_VIEW
   ============================================================ */
function horizonRow(h, body, action) {
  // #507 the plain name first; how high it is, quietly after.
  return el("div", {class: "section"},
    el("h3", {}, el("span", {}, h.name), el("span", {class: "hzalt"}, h.alt),
      action ? el("span", {style: "margin-left:auto"}, action) : null),
    body);
}
/* #507 the horizons not written yet, as one line of links. */
function horizonsNotYet(list) {
  return el("div", {class: "section hznotyet"}, el("span", {}, "Not written yet: "),
    ...list.flatMap(([name, fn], i) => [i ? el("span", {}, " · ") : null,
      el("button", {class: "textbtn", onclick: fn}, name)]).filter(Boolean));
}
