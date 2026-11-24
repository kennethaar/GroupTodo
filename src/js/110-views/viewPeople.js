function viewPeople() {
  const sub = subNow();
  const c = el("div", {class: "wrap" + (sub === "board" ? " wide" : " lwide")});
  // #509 imports and exports wait under ⋯ with the readings.
  const acts = [...peopleContactActions(), ...replyActions()].filter(b => b && b.textContent)
    .map(b => [b.textContent.trim(), () => b.click()]);
  c.append(vhead("People", "Who owes you what",
    newBtn("person", () => pickName({title: "Person", items: [], prefix: "p",
      onPick: n => { if (n) openPersonPage(n); }})), viewSeg("people", acts)));
  if (sub === "orgs") { c.append(viewOrgs(true)); return c; }
  if (!whoAmI()) c.append(el("div", {class: "news"}, el("div", {},
    "Put your name in and you will show up here. ", el("button", {class: "textbtn", onclick: () => openVaultDialog()}, "Your name"))));
  const all = peopleRows();

  if (sub === "board") { c.append(peopleBoard(all)); return c; }

  // #509 sharing is said on a person's page; the list is about what is owed.
  const rows = all;
  const card = r => el("div", {class: "cardbox", onclick: () => openPersonPage(r.name)},
    avatarNode(r.name, 36), el("h4", {}, personNameAt(r.name) + (r.me ? " (you)" : "")),
    el("p", {}, r.open.length + " open" + (r.late ? " · " + r.late + " late" : "") + " · " + r.seen),
    personAction(r));
  /* Whoever the open work names first, most-named on top; then everyone it
     does not name, under their own heading so the split is visible. */
  const list = (hits, q) => {
    // #509 who owes you longest first, then the rest as before.
    const oldest = r => Math.max(0, ...waitingRows().filter(a => waitsOn(a).some(n => samePerson(n, r.name))).map(waitAge));
    const named = hits.filter(r => r.me || r.mentions).sort((x, y) => oldest(y) - oldest(x)), quiet = hits.filter(r => !r.me && !r.mentions);
    return [pagedCard(named, personRow, noMatch(q, quiet.length ? "Nobody is named in open work." : "Nobody here yet.")),
      quiet.length ? el("div", {class: "group"}, el("span", {class: "plain"}, "Not named in any open work")) : null,
      quiet.length ? pagedCard(quiet, personRow) : null];
  };
  const f = textFilter("people", "Filter people", rows, r => [r.name, ...r.aliases, r.seen, ...r.spaces, ...personOrgs(r.name)].join(" "),
    sub === "cards" ? (hits, q) => hits.length ? el("div", {class: "cardgrid"}, ...hits.map(card))
      : emptyCard(noMatch(q, "Nobody here yet.")) : list);
  c.append(fbar(f.input), f.host);
  loadSpacesForPeople();
  return c;
}
