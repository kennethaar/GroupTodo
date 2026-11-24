/* A day page of yours opens on Today at that day, beside the other areas'. */
function pageRow(r) {
  const mine = r.kind === "journal" && myJournal(r.path);
  return el("div", {class: "task", title: mine ? "Open this day in Today" : "",
    onclick: () => mine ? go("today", isWeekPath(r.path) ? {sub: "week", todayWeek: baseName(r.path), todayWho: null, jz: null}
      : {sub: null, todayDay: baseName(r.path), todayWho: null, jz: null}) : previewPage(r.space, r.path)},
    kindDot(r.kind),
    el("div", {class: "t-body"}, el("div", {class: "t-title"}, r.title),
      // #505 the kind only when it is not a note; no folder (storage, P12), no "0 links".
      el("div", {class: "t-meta"}, r.kind !== "zettel" && r.kind !== "page" ? el("span", {class: "chip"}, PAGE_KIND_ONE[r.kind] || "Page") : null,
        r.links ? el("span", {class: "chip"}, r.links + (r.links === 1 ? " link" : " links")) : null,
        r.edited && r.kind !== "journal" ? el("span", {class: "chip"}, humanDate(r.edited)) : null,
        r.kind === "journal" ? el("span", {class: "chip"}, humanDate(baseName(r.path))) : null, spaceTag(r.space))),
    el("span", {class: "rnum"}, "›"));
}
