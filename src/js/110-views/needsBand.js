/* The Needs you band on Today (#495): what needsYou() finds, each with why it
   is here and one thing to do about it. Absent on a calm day; an item stays
   until it is dealt with, then goes (P19). Six at most, the rest one click on. */
let NEEDS_ALL = false;
function needsBand() {
  const items = needsYou();
  if (!items.length) return null;
  const days = n => n === 1 ? "1 day" : n + " days";
  const weeks = n => Math.floor(n / 7) + " weeks";
  const act = (label, fn) => el("button", {class: "btn ghost sm nact", onclick: e => { e.stopPropagation(); fn(); }}, label);
  const what = (text, fn) => el("button", {class: "textbtn nwhat", onclick: fn}, text);
  const row = x => {
    if (x.kind === "late") return el("div", {class: "nrow"},
      el("span", {class: "why late"}, "Late " + days(x.days)),
      what(titleForRow(x.a.title), () => inSpace(x.a.space, () => openTaskDetail(x.a.path, x.a.block, x.a.space))),
      act("Done", () => { inSpace(x.a.space, () => setBlockState(x.a.path, x.a.block, "DONE")); render(); }));
    if (x.kind === "wait") {
      const who = inSpace(x.a.space, () => linePeople(x.a.block))[0] || x.a.assignee || "";
      return el("div", {class: "nrow"},
        el("span", {class: "why wait"}, "Waiting " + days(x.days)),
        what(titleForRow(x.a.title), () => inSpace(x.a.space, () => openTaskDetail(x.a.path, x.a.block, x.a.space))),
        who ? act("Ask " + firstNameOf(who), () => openAskForUpdate(who, x.a.block))
            : act("Open", () => inSpace(x.a.space, () => openTaskDetail(x.a.path, x.a.block, x.a.space))));
    }
    if (x.kind === "where") return el("div", {class: "nrow"},
      el("span", {class: "why late"}, "Only in this browser"),
      el("span", {class: "nwhat"}, "Your tasks are not in a folder yet"),
      act("Choose folder", () => openSpaceStorageSetup()));
    if (x.kind === "stale") return el("div", {class: "nrow"},
      el("span", {class: "why stale"}, "Not reviewed " + weeks(x.days)),
      what(x.title, () => openPage(x.path)),
      act("Review", () => openPage(x.path)));
    return el("div", {class: "nrow"},
      el("span", {class: "why review"}, "Review due"),
      el("span", {class: "nwhat"}, "Weekly review" + (x.days ? " · last done " + days(x.days) + " ago" : "")),
      act("Start review", () => go("review")));
  };
  const shown = NEEDS_ALL ? items : items.slice(0, 6);
  return el("section", {class: "needsband", "aria-label": "Needs you"},
    el("h3", {}, "Needs you", el("span", {class: "n"}, String(items.length))),
    ...shown.map(row),
    items.length > shown.length ? el("button", {class: "textbtn nmore", onclick: () => { NEEDS_ALL = true; render(); }},
      items.length - shown.length + " more") : null);
}
