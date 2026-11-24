function horizonsLadder() {
  const c = el("div", {class: "wrap"});
  c.append(vhead("Horizons", "What it is all for, the areas you keep, and the work in them"));
  const home = homeArea();
  const homeOpen = home && LOADED.has(home);
  /* #507 bottom up: the areas you keep first, then goals, vision and purpose.
     Projects and next actions are views of their own. A horizon not written
     yet is one word on one line, not an empty box with a question in it. */
  const parts = {}, notYet = [];

  if (homeOpen) inSpace(home, () => {
    for (const key of ["purpose", "vision"]) {
      if (!horizonActive(key)) continue;
      const h = horizonMeta(key);
      if (!getHorizon(key).length) { notYet.push([h.name, () => openAreaHorizons(home)]); continue; }
      parts[key] = horizonRow(h, textHorizonCard(key, h),
        el("button", {class: "btn sm ghost", title: "Kept in " + home,
          onclick: () => openAreaHorizons(home)}, "Edit"));
    }
  });

  const gh = horizonMeta("goals");
  const goals = Spaces.list.map(sp => sp.name).filter(n => LOADED.has(n)).flatMap(n => inSpace(n, () =>
    horizonActive("goals") ? goalList().map(g => ({space: n, path: g, title: pageTitle(g), resp: areaOfGoal(g)})) : []));
  const gcard = el("div", {class: "card"});
  if (!goals.length) gcard.append(el("div", {class: "empty"}, gh.ask));
  for (const g of goals) gcard.append(el("div", {class: "prow"},
    el("span", {class: "st st-1"}, "3"),
    el("button", {class: "nm", style: "text-align:left", onclick: () => openPageIn(g.space, g.path)}, g.title),
    g.resp ? el("span", {class: "chip"}, g.resp) : null,
    spaceBadge(g.space)));
  if (goals.length) parts.goals = horizonRow(gh, gcard,
    el("button", {class: "btn sm ghost", onclick: () => openAreaHorizons(Spaces.active)}, "+ Goal"));
  else if (horizonActive("goals")) notYet.push([gh.name, () => openAreaHorizons(Spaces.active)]);

  const ah = Object.assign({}, horizonMeta("areas"), {name: "Areas"});
  const acard = el("div", {class: "card"});
  for (const sp of Spaces.list) {
    const s = areaSummary(sp.name);
    const row = el("div", {class: "arow", "data-space": sp.name},
      el("div", {class: "arow-top"},
        s && s.face ? s.face : el("span", {class: "arow-dot", style: "background:" + spaceColor(sp.name)}),
        el("button", {class: "nm", onclick: () => openAreaHorizons(sp.name)}, sp.name),
        s ? null : el("span", {class: "sub"}, "opening..."),
        s ? el("span", {class: "chip"}, s.active + (s.active === 1 ? " active project" : " active projects")) : null,
        s && s.waiting ? el("span", {class: "chip"}, s.waiting + " waiting") : null,
        el("button", {class: "btn sm ghost", style: "margin-left:auto", onclick: () => openAreaHorizons(sp.name)}, "Horizons ›")));
    if (s) {
      const chips = el("div", {class: "arow-resp"});
      if (!s.resp.length) chips.append(el("span", {class: "sub"}, "No responsibilities written down yet"));
      for (const r of s.resp.slice(0, 12)) {
        const chip = el("button", {class: "chip b", draggable: "true",
          title: "Open, or drag onto another area to move it there with its projects",
          onclick: () => openPageIn(sp.name, r.path)}, r.title);
        chip.addEventListener("dragstart", e => {
          DRAGGED = {kind: "dirpage", items: [{page: {path: r.path, space: sp.name}}]};
          try { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", r.title); } catch (_) {}
        });
        chip.addEventListener("dragend", () => { DRAGGED = null; });
        chips.append(chip);
      }
      if (s.resp.length > 12) chips.append(el("button", {class: "textbtn", onclick: () => openAreaHorizons(sp.name)},
        "+" + (s.resp.length - 12) + " more"));
      row.append(chips);
    }
    respDropTarget(row, sp.name);
    acard.append(row);
  }
  parts.areas = horizonRow(ah, acard,
    el("button", {class: "btn sm ghost", onclick: () => newSpacePrompt()}, "+ New area"));
  for (const k of ["areas", "goals", "vision", "purpose"]) if (parts[k]) c.append(parts[k]);
  if (notYet.length) c.append(el("div", {class: "section hznotyet"}, el("span", {}, "Not written yet: "),
    ...notYet.flatMap(([name, fn], i) => [i ? el("span", {}, " · ") : null, el("button", {class: "textbtn", onclick: fn}, name)]).filter(Boolean)));
  return c;
}
