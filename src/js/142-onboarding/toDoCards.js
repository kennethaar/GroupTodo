/* #576 step 2: a card per list, with what it becomes, its tags to turn into
   contexts and an example with its own first task. Done tasks stay out unless
   ticked. That tick and the line saying where everything goes stay beside Add,
   out of the scroll, and a redraw keeps the place in the lists. */
function toDoCards(text, st = null, focusAt = null) {
  const r = parseToDoMail(text);
  st = st || {pick: r.lists.map(toDoGuess), withDone: false, ctx: r.lists.map(toDoHaveCtx),
    tags: r.lists.map(l => new Set(toDoListTags(l, true).filter(t => contextList().some(c => c.toLowerCase() === ctxSlug(t).toLowerCase()))))};
  const redraw = at => { const y = $("#modalRoot .modal .body")?.scrollTop || 0; toDoCards(text, st, at);
    const b = $("#modalRoot .modal .body"); if (b) b.scrollTop = y; };
  const parts = toDoPlan(r, st);
  const nd = r.lists.reduce((s, l) => s + l.tasks.length - toDoOpen(l).length, 0);
  const isNew = t => !contextList().some(c => c.toLowerCase() === ctxSlug(t).toLowerCase());
  modal({center: true, title: TODO_TITLE,
    body: el("div", {class: "mst-body"}, ...r.lists.map((l, i) => el("div", {class: "mst-card"},
        el("div", {class: "mst-name"}, el("b", {}, toDoNice(l.name)), el("small", {}, toDoCounts(l))),
        toDoChips(toDoBare(l.name) + " becomes", st.pick[i], (v, key) => { st.pick[i] = v; redraw(key ? i : null); }),
        st.pick[i] === "tasks" ? toDoCtxRow(l, i, st, redraw) : null,
        toDoListTags(l, st.withDone).length ? el("fieldset", {class: "mst-tags"}, el("legend", {}, "Tags to turn into contexts"),
          ...toDoListTags(l, st.withDone).map(t => el("label", {}, el("input", {type: "checkbox", checked: st.tags[i].has(t) || null,
            onchange: e => { e.target.checked ? st.tags[i].add(t) : st.tags[i].delete(t); redraw(); }}),
            " #" + t + " → @" + ctxSlug(t) + (isNew(t) ? " (new)" : "")))) : null,
        el("div", {class: "mst-ex"}, toDoExample(l, st, i))))),
    foot: [el("div", {class: "mst-pin"}, nd ? el("label", {class: "mst-done"}, el("input", {type: "checkbox", checked: st.withDone || null,
        onchange: e => { st.withDone = e.target.checked; redraw(); }}),
        " Also bring the " + nd + " done tasks (they arrive marked done)") : null,
      el("div", {class: "mst-sum"}, parts.join(" · "))),
      el("button", {class: "btn ghost", onclick: () => toDoPasteStep(text, st)}, "◂ Back"), el("div", {style: "flex:1"}),
      el("button", {class: "btn primary", onclick: () => toDoFinish(r, st, parts)}, "Add " + toDoPl(r.lists.length, "list", "lists"))]});
  if (focusAt != null) setTimeout(() => document.querySelectorAll(".modal .mst-chips")[focusAt]?.querySelector("[aria-checked=true]")?.focus(), 30);
}
