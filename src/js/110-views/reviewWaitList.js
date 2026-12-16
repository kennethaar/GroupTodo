/* Chase waiting for, on its step's own screen (#508): what you are owed,
   never asked and oldest first, each with Ask now and Got it. The first few,
   the rest a click away; the full Waiting for for a longer look. */
function reviewWaitList(step) {
  const never = a => askedDays(a.block) == null && !isMember(a.assignee);
  const rows = waitingRows().slice().sort((x, y) => never(y) - never(x) || (y.age ?? -1) - (x.age ?? -1));
  if (!rows.length) return el("p", {class: "plain"}, "Nobody owes you anything.");
  const lates = rows.filter(isWaitLate);
  const days = n => n + (n === 1 ? " day" : " days");
  const row = a => {
    const asked = askedDays(a.block), who = a.assignee && !samePerson(a.assignee, whoAmI()) ? a.assignee : "";
    return el("div", {class: "dash-item rwait-row"},
      el("span", {style: "flex:1;min-width:0"},
        el("span", {translate: "no", html: renderInline(a.title)}),
        el("small", {class: "plain"}, " · " + [a.age != null ? days(a.age) : "",
          isMember(who) ? "in the area" : asked == null ? "never asked" : asked ? "asked " + days(asked) + " ago" : "asked today"].filter(Boolean).join(" · "))),
      who && !isMember(who) ? el("button", {class: "textbtn", type: "button", title: "One file they tick off and send back",
        onclick: () => openAskForUpdate(who)}, "Ask now") : null,
      el("button", {class: "fix", type: "button", onclick: () => inSpace(a.space, () => setBlockState(a.path, a.block, "DONE"))}, "Got it"));
  };
  const SHOW = 3, list = el("div", {class: "card rwait"}, ...rows.slice(0, SHOW).map(row));
  if (rows.length > SHOW) {
    const more = el("div", {class: "dash-item"}, el("span", {class: "plain", style: "flex:1"}, (rows.length - SHOW) + " more"),
      el("button", {class: "textbtn", type: "button", onclick: () => { more.replaceWith(...rows.slice(SHOW).map(row)); }}, "Show all"));
    list.append(more);
  }
  const followBar = lates.length ? el("div", {class: "rwait-bar"},
    el("button", {class: "btn primary sm", type: "button",
      onclick: () => { WAIT_DECK.idx = 0; goReviewDoor(step, "waiting", {waitFollow: true, waitWho: null}); }},
      "Follow up (" + lates.length + " late)")) : null;
  return el("div", {}, followBar, list, el("p", {class: "rstrip-also"},
    el("button", {class: "textbtn", type: "button", onclick: () => goReviewDoor(step, "waiting")}, "Open the full Waiting for ›")));
}
