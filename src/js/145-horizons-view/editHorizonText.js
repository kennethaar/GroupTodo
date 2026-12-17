/* space: the area it is kept in, when that is not the one showing (#507). */
function editHorizonText(key, h, space) {
  const ta = el("textarea", {placeholder: h.ask, style: "min-height:130px"});
  ta.value = getHorizon(key).join("\n");
  modal({
    center: true, title: h.name,
    body: el("div", {class: "field"}, el("label", {}, h.ask), ta),
    foot: [el("button", {class: "btn ghost", onclick: closeModal}, "Cancel"),
           el("button", {class: "btn primary", onclick: () => {
             const save = () => setHorizon(key, ta.value.split("\n"));
             space ? inSpace(space, save) : save(); closeModal(); render();
           }}, "Save")],
  });
}
