/* ============================================================
   145_HORIZONS_VIEW
   ============================================================ */
function horizonRow(h, body, action) {
  return el("div", {class: "section"},
    // #507 the plain name first; how high it is, quietly after.
    el("h3", {},
      el("span", {}, h.name),
      el("span", {class: "hzalt"}, h.alt),
      action ? el("span", {style: "margin-left:auto"}, action) : null),
    body);
}
