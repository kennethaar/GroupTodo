/* The readings of a view, as one segmented control at the end of the heading. */
/* On a phone the same readings are one dropdown, "List ▾", beside the title. */
/* #503 a view can keep its rare readings and actions under ⋯ (acts: [label,
   fn]). Projects shows List and Board; Timeline, Report and Hours wait there,
   and the reading you are on always stands in the switch, so you see where
   you are. */
function viewSeg(view, acts = []) {
  // The weekly review has no tabs: one path, with its rail on every screen (#508).
  if (view === "review") return null;
  const cur = subNow();
  const subs = SUBS[view].filter(([k]) => k === cur || subShown(view, k));
  /* #503 the weekly review left Projects' switch: it is always in the
     sidebar, with a mark when it is due (P15: a switch holds readings). */
  /* The contexts have no sidebar entry of their own (#312): their two readings
     are at the end of Next's switch. */
  if (view === "next") subs.push(...SUBS.contexts.map(([k, label]) => ["@ctx:" + k, label]));
  const pick = k => k.startsWith("@ctx:") ? pickSub("contexts", k.slice(5)) : pickSub(view, k);
  const now = subs.find(([k]) => k === cur);
  // #494 #500 #509 three readings at most; People & Organisations keep List on top and Board/Cards under ⋯.
  const FRONT = {projects: ["list", "board"], pages: ["list", "tree"], next: ["list", "board", "agenda"], people: ["list"], orgs: ["list"]};
  const front = FRONT[view] ? subs.filter(([k]) => FRONT[view].includes(k) || k === cur) : subs;
  const hideSeg = front.length <= 1 && (!front.length || cur === front[0][0]);
  // #505 a line between the readings and the actions: one changes the view, the other opens a dialog.
  const reads = (hideSeg ? subs : subs.filter(s => !front.includes(s)))
    .map(([k, label]) => [hideSeg && k === cur ? "✓ " + label : label, () => pick(k)]);
  const rest = [...reads, ...(reads.length && acts.length ? [null] : []), ...acts];
  const close = e => e.currentTarget.closest("details").removeAttribute("open");
  const more = rest.length ? el("details", {class: "viewmenu vmore",
    onkeydown: e => { if (e.key === "Escape" && e.currentTarget.open) { e.currentTarget.removeAttribute("open"); e.currentTarget.querySelector("summary").focus(); } },
    onfocusout: e => { if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) e.currentTarget.removeAttribute("open"); }},
    el("summary", {class: "textbtn", title: "More", "aria-label": "More"}, "⋯"),
    el("div", {class: "vmenu"}, ...rest.map(r => r ? el("button", {class: "textbtn",
      onclick: e => { close(e); r[1](); }}, r[0]) : el("hr", {class: "vmenu-sep"})))) : null;
  return el("span", {class: "vswitch"},
    hideSeg ? null : el("div", {class: "vseg", role: "group", "aria-label": "View as"},
      ...front.map(([k, label]) => el("button", {"aria-pressed": String(cur === k),
        onclick: () => pick(k)}, label))),
    more,
    hideSeg ? null : el("span", {class: "vsel"}, el("span", {"aria-hidden": "true"}, (now ? now[1] : "") + " ", svgIcon(ICON_CARET)),
      fselect("View as", cur, subs, pick)));
}
