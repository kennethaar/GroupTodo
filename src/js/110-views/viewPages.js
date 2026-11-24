/* Pages (#505) read like a notes app: what you pinned, what you touched this
   week, then everything A to Z. Only your own pages: the app's lists (8/,
   kind checklist) live in Routines and Settings. Three kinds as chips --
   Notes, Projects, People -- and the rest under More; List and Tree as
   readings, the board and the maps under ⋯ with a new recipe and a template. */
function viewPages() {
  const sub = subNow();
  const c = el("div", {class: "wrap" + (sub === "list" ? "" : " wide")});
  c.append(vhead("Pages", multiSpace() ? "Everything in the areas you are showing" : "Everything in " + (Spaces.active || "this area"),
    viewSeg("pages", [["New recipe", () => openRecipeWithAI()], ["From a template", () => openTemplatePicker()]])));
  if (sub === "mindmap") { c.append(viewPlex()); return c; }
  if (sub === "graph") { c.append(viewGraphMap()); return c; }
  if (sub === "tree") { c.append(viewRelationshipBoard()); return c; }
  if (sub === "board") { c.append(viewKindBoard()); return c; }

  /* One folder at a time. Journals are a folder of their own, kept out of
     "All pages" so a year of day pages does not bury everything else. */
  const all = pageRowsVisible().filter(r => r.kind !== "checklist");
  const counts = {};
  for (const r of all) counts[r.kind] = (counts[r.kind] || 0) + 1;
  const kind = counts[PREF.get("pages.kind", "")] ? PREF.get("pages.kind", "") : "";
  const setKind = v => { PREF.set("pages.kind", v); render(); };
  const rows = all.filter(r => kind ? r.kind === kind : r.kind !== "journal");
  const az = (a, b) => a.title.localeCompare(b.title);
  const newest = (a, b) => String(b.edited).localeCompare(String(a.edited)) || az(a, b);
  const pinned = new Set(pins().map(p => (p.space || "") + "|" + p.path));
  const weekAgo = shiftISO(todayISO(), -7);
  const f = textFilter("pages", "Filter " + (kind ? PAGE_KINDS[kind] : "all pages").toLowerCase(), rows,
    r => [r.title, r.path, ...inSpace(r.space, () => pageAliases(r.path))].join(" "), (hits, q) => {
      if (!hits.length) return taskCard([], noMatch(q, "Nothing here yet."));
      if (q || kind === "journal") return pagedCard(hits.slice().sort(kind === "journal" ? newest : az), pageRow);
      const pin = hits.filter(r => pinned.has((r.space || "") + "|" + r.path));
      const recent = hits.filter(r => !pin.includes(r) && r.edited && String(r.edited) >= weekAgo).sort(newest);
      return el("div", {},
        pin.length ? section("Pinned", pin.length, el("div", {class: "card"}, ...pin.map(pageRow))) : null,
        recent.length ? section("Recent", recent.length, el("div", {class: "card"}, ...recent.slice(0, 12).map(pageRow))) : null,
        el("details", {class: "section fold", open: !pin.length && !recent.length ? "" : null},
          el("summary", {}, "All A–Z", el("span", {class: "n"}, String(hits.length))),
          pagedCard(hits.slice().sort(az), pageRow)));
    });
  // Notes, Projects and People as chips; the other kinds under More.
  const main = ["zettel", "project", "person"].filter(k => counts[k]);
  const rest = Object.keys(PAGE_KINDS).filter(k => !main.includes(k) && counts[k]);
  const moreSel = rest.length ? fselect("More kinds", rest.includes(kind) ? kind : "", [["", "More ▾"],
    ...rest.map(k => [k, PAGE_KINDS[k] + " · " + counts[k]])], v => setKind(v)) : null;
  c.append(addTaskRow({note: true}));
  c.append(fbar(f.input,
    fchip("All pages", !kind, () => setKind(""), all.length - (counts.journal || 0)),
    ...main.map(k => fchip(PAGE_KINDS[k], kind === k, () => setKind(k), counts[k])),
    moreSel), f.host);
  return c;
}
