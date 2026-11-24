/* #509 a person, by what you need before a call: their name and organisation
   (quiet), what they owe you and for how long (amber after a week, red after
   two), and what is open with them. Whether they share an area is said on
   their page, not on every row. The one thing to do -- ask for an update --
   shows only when something they owe you is late. */
function personRow(r) {
  const owed = waitingRows().filter(a => waitsOn(a).some(n => samePerson(n, r.name)));
  const oldest = Math.max(0, ...owed.map(waitAge));
  const ageCls = oldest >= 14 ? " late" : oldest >= 7 ? " warn" : "";
  return el("div", {class: "task prow", onclick: () => openPersonPage(r.name)},
    avatarNode(r.name, 30),
    el("div", {class: "t-body"},
      el("div", {class: "t-title"}, el("b", {}, personBareName(r.name) + (r.me ? " (you)" : "")),
        ...personOrgs(r.name).map(o => el("span", {class: "porg"}, " · " + o))),
      el("div", {class: "t-meta"},
        el("span", {class: "t-info"},
          owed.length ? el("span", {class: "rnum"}, "owes you " + owed.length) : null,
          owed.length && oldest ? el("span", {class: "t-age" + ageCls}, oldest + (oldest === 1 ? " day" : " days")) : null,
          r.open.length ? el("span", {class: "rnum quiet"}, r.open.length + " open" + (r.late ? " · " + r.late + " late" : "")) : null,
          oldest >= 7 ? personAction(r) : null))));
}
