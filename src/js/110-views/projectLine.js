/* #503 a project in Projects, on one line: its name with its next action
   under it, then only what needs you about it -- late work, no next action,
   not reviewed for weeks -- and done/total. Ten fit on a screen and fifty on
   a short scroll, so every active project stays in sight without a click.
   The card with its fields and faces is the project's page and the board. */
function projectLine(r) {
  const title = inSpace(r.space, () => pageTitle(r.path));
  const open = openOf(projectActions(r)), tally = projectTally(r);
  const total = open.length + tally.done;
  const nxt = open.find(a => a.state === "DOING") || open.find(a => a.state === "TODO") || null;
  const today = todayISO();
  const late = open.filter(a => a.due && a.due < today).length;
  const rev = inSpace(r.space, () => dateIn(getPage(r.path)?.props?.reviewed));
  const idle = rev ? dateDiffDays(rev, today) : null;
  const active = effStatus(r) === "1";
  const chips = [
    r._all ? el("span", {class: "chip"}, STATUS_LABEL[effStatus(r)]) : null,
    r._held ? el("button", {class: "chip b", title: "Change the day, or bring it back now",
      onclick: e => { e.stopPropagation(); inSpace(r.space, () => openProjectHold(r.path)); }}, holdArrow(r._held)) : null,
    late ? el("span", {class: "chip late"}, late + " late") : null,
    active && !nxt && !r._held ? el("span", {class: "chip wt"}, "No next action") : null,
    active && idle != null && idle >= 21 ? el("span", {class: "chip wt"}, "Not reviewed for " + Math.floor(idle / 7) + " weeks") : null,
    spaceTag(r.space),
  ].filter(Boolean);
  return el("div", {class: "task pline", onclick: e => { if (!e.target.closest("[data-link], button")) openPageIn(r.space, r.path); }},
    el("div", {class: "t-body"},
      el("div", {class: "t-title"}, el("button", {class: "textbtn pname", onclick: e => { e.stopPropagation(); openPageIn(r.space, r.path); }}, title)),
      nxt ? el("div", {class: "pnext"}, svgIcon(ICON.next), " ", titleForRow(nxt.title)) : null),
    el("div", {class: "pline-r"}, ...chips,
      el("span", {class: "frac", title: tally.done + " of " + total + " done"}, tally.done + "/" + total)));
}
