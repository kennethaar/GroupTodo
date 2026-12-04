function viewSearch() {
  const c = el("div", {class: "wrap"});
  c.append(vhead("Search", "Tasks and pages, in every area you are showing"));
  const run = () => {
    const draft = trim(state.searchDraft);
    /* A path is an address, not a phrase: somebody has pasted what another
       person's "copy path" gave them, and they mean open it. pathHit decides
       -- anything that is not path-shaped comes back null and is searched. */
    const hit = pathHit(draft);
    if (hit && !hit.missing) { openPageIn(hit.space, hit.path); return; }
    if (hit) notify("No page at " + hit.path + " in any area open here. " +
                    "Searching for it as words instead.", "warn");
    state.query = draft;
    render();
  };
  const input = el("input", {
    placeholder: "Search every block and page, then press Enter...",
    value: state.searchDraft,
    oninput: e => { state.searchDraft = e.target.value; },
    onkeydown: e => {
      if (e.key === "Enter") { e.preventDefault(); run(); }
      else if (e.key === "Escape") { e.target.blur(); }
    },
  });
  c.append(el("div", {class: "filterbox", style: "padding:14px 0"}, input,
    el("button", {class: "btn sm primary", onclick: run}, "Search")));
  /* The box keeps the keys. Pressing Enter rebuilds the screen, and a search
     box you have to click back into before you can correct a word is a box
     that has thrown your place away. */
  requestAnimationFrame(() => {
    if ($("#modalRoot").firstChild) return;
    input.focus();
    const n = input.value.length;
    try { input.setSelectionRange(n, n); } catch (_) {}
  });

  // The filter is a choice about the results, so changing it re-reads the
  // search you already ran rather than asking you to run it again.
  c.append(fbar(...SEARCH_FILTERS.map(([id, label]) =>
    fchip(label, state.searchFilter === id, () => { state.searchFilter = id; render(); }))));

  const q = trim(state.query).toLowerCase();
  if (!q) {
    c.append(el("div", {class: "empty"},
      "Type what you are looking for and press Enter. The start of a word is enough, and a " +
      "small typo is forgiven. Lines with most of the words come under Close matches."));
    return c;
  }
  const keep = SEARCH_KEEP[state.searchFilter] || SEARCH_KEEP.all;
  const hits = searchHits(q).filter(keep);
  const full = hits.filter(h => !h.close), close = hits.filter(h => h.close);
  const row = h => {
    const label = inSpace(h.space, () => h.block ? h.block.title : pageTitle(h.path));
    // A page hit is already named by its title; a line says which page it is on.
    const where = h.block || /^journals\//i.test(h.path) ? inSpace(h.space, () => placeName(h.path)) : null;
    return el("button", {class: "dash-item",
      onclick: () => h.block ? inSpace(h.space, () => openTaskDetail(h.path, h.block, h.space))
                             : openPageIn(h.space, h.path)},
      h.block ? stateChip(h.block.state, h.block) : null,
      searchMark(el("span", {translate: "no", html: renderInline(label)}), h.found),
      multiSpace() && h.space ? spaceBadge(h.space) : null,
      h.archived ? el("span", {class: "chip"}, "archived") : null,
      where ? el("span", {class: "p where"}, where) : null);
  };
  const card = el("div", {class: "card"});
  if (!full.length) {
    card.append(el("div", {class: "empty"}, close.length ? "No line has every word."
      : state.searchFilter === "all"
      ? "No matches."
      : "No matches among " + (state.searchFilter === "todos" ? "todos" : "projects") +
        ". Try Everything."));
  }
  for (const h of full.slice(0, 300)) card.append(row(h));
  c.append(section("Results", full.length, card));
  /* Lines with most of the words (#545), under the results and apart from
     them, so a word misremembered still finds the line. */
  if (close.length) {
    const more = el("div", {class: "card"});
    for (const h of close.slice(0, 100)) more.append(row(h));
    c.append(section("Close matches", close.length, more, el("span", {class: "h3aside"}, "most of the words")));
  }
  return c;
}
