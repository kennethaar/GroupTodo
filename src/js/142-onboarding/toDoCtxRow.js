/* A context for every task of a list, as for a list of errands. Filled in
   only when you have a context of that name; otherwise one press puts the
   list's name in. */
function toDoCtxRow(l, i, st, redraw) {
  const id = "mst-ctx-" + i, name = toDoBare(l.name);
  const inp = el("input", {id, class: "mst-ctxin", list: id + "-dl", placeholder: "none", value: st.ctx[i] || "",
    onchange: e => { st.ctx[i] = e.target.value.replace(/^@/, "").trim() || null; redraw(); }});
  const use = !st.ctx[i] && !TODO_BUILTIN.has(name.toLowerCase())
    ? el("button", {type: "button", class: "btn ghost mst-use", onclick: () => { st.ctx[i] = name; redraw(); }}, "Use @" + ctxSlug(name)) : null;
  return el("div", {class: "mst-ctx"}, el("label", {for: id}, "Context for every task: @"), inp,
    el("datalist", {id: id + "-dl"}, ...contextList().map(c => el("option", {value: c}))), use);
}
