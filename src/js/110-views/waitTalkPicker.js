/* #501 Talking to picker: lists everyone who either owes you something or has
   your own open tasks naming them (@agenda), sorted oldest/late owed first,
   with instant type-ahead and arrow/Enter/Esc keyboard support (P6). */
function waitTalkPeople() {
  const by = new Map();
  const ensure = name => {
    const k = slugPerson(name);
    if (!by.has(k)) by.set(k, {key: k, name, owes: [], raise: []});
    return by.get(k);
  };
  for (const a of waitingRows()) {
    const n = waitName(a);
    if (n === WAIT_NOBODY) continue;
    ensure(n).owes.push(a);
  }
  for (const a of mentionRows()) {
    const g = ensure(a.mention);
    if (!g.owes.some(w => w.block === a.block) && !g.raise.some(r => r.block === a.block)) g.raise.push(a);
  }
  return Array.from(by.values()).map(g => ({
    ...g,
    hasLate: g.owes.some(isWaitLate),
    maxAge: g.owes.length ? Math.max(...g.owes.map(a => waitAgeDays(a) ?? -1)) : -1,
  })).sort((a, b) => (b.hasLate - a.hasLate) || (b.maxAge - a.maxAge) || (b.raise.length - a.raise.length) || a.name.localeCompare(b.name));
}

function waitTalkPicker(label, curSlug = null) {
  const people = waitTalkPeople();
  if (!people.length) return null;
  let open = false, q = "", sel = 0;
  const wrap = el("div", {class: "wtalk"});
  const btn = el("button", {type: "button", class: "wtalk-btn" + (curSlug ? " on" : ""),
    "aria-expanded": "false", "aria-haspopup": "dialog",
    title: "Narrow to one person, with what they owe you and what you meant to raise with them"}, label);
  let pop = null;
  const close = (refocus = false) => {
    if (!open) return;
    open = false;
    btn.setAttribute("aria-expanded", "false");
    if (pop) { pop.remove(); pop = null; }
    document.removeEventListener("mousedown", outside, true);
    if (refocus) btn.focus();
  };
  const outside = e => { if (!wrap.contains(e.target)) close(); };
  const pick = key => { close(); go("waiting", {sub: "list", waitWho: key, waitFollow: false}); };
  const drawList = (host, input) => {
    const needle = trim(q).toLowerCase();
    const hits = people.filter(p => !needle || p.name.toLowerCase().includes(needle));
    if (sel >= hits.length) sel = Math.max(0, hits.length - 1);
    host.replaceChildren(...(hits.length ? hits.map((p, i) => el("button", {
      type: "button", class: "wtalk-item" + (i === sel ? " sel" : ""),
      onclick: () => pick(p.key),
    },
      avatarNode(p.name, 20),
      el("span", {class: "wtalk-nm"}, p.name),
      el("span", {class: "wtalk-meta"}, [
        p.owes.length ? p.owes.length + " owed" : "",
        p.raise.length ? p.raise.length + " to raise" : "",
      ].filter(Boolean).join(" \u00b7 "))))
      : [el("div", {class: "wtalk-empty"}, "No match.")]));
    input._hits = hits;
  };
  const openPop = () => {
    open = true; q = ""; sel = 0;
    btn.setAttribute("aria-expanded", "true");
    const list = el("div", {class: "wtalk-list"});
    const input = el("input", {type: "text", class: "wtalk-q", placeholder: "Type a name\u2026",
      "aria-label": "Filter people", autocomplete: "off"});
    input.addEventListener("input", () => { q = input.value; sel = 0; drawList(list, input); });
    input.addEventListener("keydown", e => {
      const hits = input._hits || [];
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); return; }
      if (e.key === "ArrowDown" && hits.length) { e.preventDefault(); sel = (sel + 1) % hits.length; drawList(list, input); return; }
      if (e.key === "ArrowUp" && hits.length) { e.preventDefault(); sel = (sel - 1 + hits.length) % hits.length; drawList(list, input); return; }
      if (e.key === "Enter" && hits[sel]) { e.preventDefault(); pick(hits[sel].key); }
    });
    drawList(list, input);
    pop = el("div", {class: "wtalk-pop", role: "dialog", "aria-label": "Talking to"},
      input, list,
      el("div", {class: "wtalk-note"}, "Shows both what they owe you and what you meant to raise with them."));
    wrap.append(pop);
    document.addEventListener("mousedown", outside, true);
    queueMicrotask(() => input.focus());
  };
  btn.onclick = e => { e.stopPropagation(); if (open) close(true); else openPop(); };
  wrap.append(btn);
  return wrap;
}
