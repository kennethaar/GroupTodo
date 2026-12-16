/* #509 Person row (Krug B1): native clickable row body + sibling Ask for
   update button only when something they owe is late. Sharing status stays
   on the person's page, not on every list row. */
function personRow(r, opts = {}) {
  const orgs = personOrgs(r.name);
  const meta = [];
  if (r.owes > 0) {
    const cls = r.oldest >= 14 ? "red" : (r.oldest >= 7 || r.waitLate) ? "amber" : "quiet";
    const ageText = r.oldest > 0 ? " · " + r.oldest + "d" : r.waitLate ? " · past due" : "";
    meta.push(el("span", {class: "age-pill " + cls}, "Owes you " + r.owes + ageText));
  }
  const bits = [];
  if (r.toRaise > 0) bits.push(r.toRaise + " to raise");
  const extra = Math.max(0, r.open.length - r.owes);
  if (r.owes === 0 && extra > 0) bits.push(extra + (r.toRaise > 0 ? " other open" : " open"));
  else if (r.owes > 0 && extra > 0) bits.push(extra + " other");
  if (bits.length) meta.push(el("span", {class: "open-txt rnum"}, bits.join(" · ")));

  const owedSub = r.owes > 0 && r.topOwed
    ? (r.owes > 1 ? r.topOwed + " · +" + (r.owes - 1) + " more" : r.topOwed)
    : "";

  const canAsk = !r.me && !r.member && !r.household && r.waitLate;
  const actNode = canAsk
    ? el("div", {class: "pact" + (opts.owedGroup ? " owed-slot" : "")},
        el("button", {
          type: "button", class: "btn sm",
          title: "One file they tick off and send back",
          onclick: () => openAskForUpdate(r.name),
        }, "Ask for update"))
    : opts.owedGroup
      ? el("div", {class: "pact owed-slot empty-slot", "aria-hidden": "true"})
      : null;

  return el("div", {class: "prow task" + (opts.quiet ? " quiet-row" : "")},
    el("button", {
      type: "button", class: "prow-main",
      onclick: () => openPersonPage(r.name),
    },
      avatarNode(r.name, 32),
      el("span", {class: "pbody"},
        el("span", {class: "pname-line"},
          el("span", {class: "pname"}, personBareName(r.name) + (r.me ? " (you)" : "")),
          orgs.length ? el("span", {class: "porg"}, orgs.join(" · ")) : null),
        owedSub ? el("span", {class: "psub"}, owedSub) : null),
      meta.length ? el("span", {class: "pmeta"}, ...meta) : null),
    actNode);
}
