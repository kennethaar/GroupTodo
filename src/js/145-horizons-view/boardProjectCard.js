/* A project card says the things you need in order to decide where it belongs:
   how much is open in it, whether anything can actually be started, what it is
   waiting on, and how long since anybody looked at it. */
function boardProjectCard(r, stuck) {
  const {path, space} = r;
  const info = inSpace(space, () => ({
    title: pageTitle(path),
    blockers: blockersOf(path).map(pageTitle),
    area: areaOfProject(path),
    outcome: outcomeOf(path),
    purpose: trim(getPage(path)?.props?.purpose || ""),
  }));
  const needs = projectNeeds(r);
  const stale = needs.staleWeeks;
  const nextLine = needs.next ? plainTitle(needs.next.title) : "";
  const twin = twinsOf(space, path);
  const card = el("button", {
    class: "bcard", draggable: "true",
    data: {path},
    onclick: e => {
      if (boardPickClick(e, "project", space + "|" + path)) return;
      if (e.target.closest("[data-link]")) return;
      openPageIn(space, path);
    },
  },
    parentLine(space, path),
    el("div", {class: "bcard-top"},
      el("div", {class: "bcard-title"}, info.title)),
    // #503 the next action in full; the other fields wait for the pointer or focus.
    nextLine ? el("div", {class: "bcard-next"}, svgIcon(ICON.next), " ", nextLine) : null,
    // Why, from natural planning: on the card you point at, not on every card.
    info.purpose ? el("div", {class: "bcard-purpose", translate: "no"}, info.purpose) : null,
    el("div", {class: "bcard-meta"},
      multiSpace() ? spaceBadge(space) : null,
      info.area ? el("span", {class: "chip proj"}, info.area) : null,
      // #503 the same words as the list: late, no next action, done of all.
      needs.late ? el("span", {class: "chip late"}, needs.late + " late")
        : needs.pastDeadline ? el("span", {class: "chip late", title: "Past its deadline"}, "Late") : null,
      needs.total ? el("span", {class: "chip", title: needs.done + " of " + needs.total + " done"}, needs.done + "/" + needs.total) : null,
      ...priceChips(projectTally({space, path})),
      (stuck.has(path) && space === Spaces.active)
        ? el("span", {class: "chip miss b"}, "No next action") : null,
      info.blockers.length ? el("span", {class: "chip late"}, "blocked by " + info.blockers.join(", ")) : null,
      // #503 review age only when stale: an exception, not a stamp on every card.
      stale ? el("span", {class: "chip age quiet", title: "Not reviewed for " + stale + " weeks"}, stale + " weeks unreviewed") : null,
      twin ? el("span", {class: "chip late b",
        title: "Looks like " + twin.rows.filter(x => !(x.space === space && x.path === path)).map(x => x.title).join(", "),
        onclick: e => { e.stopPropagation(); openTwins(twin); }}, "looks alike") : null,
      r._urg != null ? el("span", {class: "chip urg onhover", title: "Urgency of its most urgent open action, " +
        "or of its own deadline and chain when it has none"}, svgIcon(ICON_ARROW_UP), " " + r._urg) : null),
    projectFieldPills(r, {skip: ["status", "next"]}));
  // Two spaces can hold the same path, so what makes a project card itself is
  // the space it is in as well as the file it is.
  return makeCardDraggable(card, "project", {project: r}, space + "|" + path);
}
