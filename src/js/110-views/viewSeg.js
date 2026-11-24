/* The readings of a view, as one segmented control at the end of the heading. */
/* On a phone the same readings are one dropdown, "List ▾", beside the title. */
/* #494 three at most in the switch, the rest under ⋯. The reading you are on
   always stands in the switch, so you see where you are. */
function viewSeg(view, acts = []) {
  // #503 Projects shows List and Board; Reports waits under ⋯ (#510: the three in one).
  const old = view === "projects" ? REPORT_TABS.map(t => t[2]) : [];
  const cur = old.includes(subNow()) ? "reports" : subNow(), max = view === "projects" || view === "pages" ? 2 : 3;
  const subs = SUBS[view].filter(([k]) => !old.includes(k) && (k === cur || subShown(view, k)));
  /* The weekly review is a reading of Projects that has screens of its own:
     it opens as its own view. The way back sits above its title (vhead),
     never in this switch, which holds only readings (P15, #318). */
  // #503 the weekly review left Projects' switch: it is in the sidebar when due, and in Routines.
  /* The contexts have no sidebar entry of their own (#312): their two readings
     are at the end of Next's switch. */
  if (view === "next") subs.push(...SUBS.contexts.map(([k, label]) => ["@ctx:" + k, label]));
  // #504 a reading of Routines shows once it has something in it.
  if (view === "routines") subs.splice(0, subs.length, ...subs.filter(([k]) => k === cur || k === "checklists" ||
    (k === "chores" ? allChores().length > 0 || asNeededChores().length > 0 : trackerList().length > 0)));
  // #497 without Organise a view is one list: its first reading, or the one you are on.
  if (!kitOn("organise")) subs.splice(0, subs.length, ...subs.filter(([k], i) => i === 0 || k === cur).slice(0, 1));
  const pick = k => k === "@review" ? go("review") : k.startsWith("@ctx:") ? pickSub("contexts", k.slice(5)) : pickSub(view, k);
  const now = subs.find(([k]) => k === cur);
  let front = subs.slice(0, max);
  if (now && !front.includes(now)) front = [...subs.slice(0, max - 1), now];
  const rest = subs.filter(s => !front.includes(s));
  /* #499 the view's rare actions (Export) wait under the same ⋯, after its readings. */
  const more = rest.length || acts.length ? el("details", {class: "vmore",
    onkeydown: e => { if (e.key === "Escape" && e.currentTarget.open) { e.currentTarget.removeAttribute("open"); e.currentTarget.querySelector("summary").focus(); } },
    onfocusout: e => { if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) e.currentTarget.removeAttribute("open"); }},
    el("summary", {class: "textbtn", title: "More ways to see it", "aria-label": "More ways to see it"}, "⋯"),
    el("div", {class: "vmenu"}, ...rest.map(([k, label]) => el("button", {class: "textbtn",
      onclick: e => { e.currentTarget.closest("details").removeAttribute("open"); pick(k); }}, label)),
      rest.length && acts.length ? el("hr") : null,
      ...acts.map(([label, fn]) => el("button", {class: "textbtn vact", onclick: e => { e.currentTarget.closest("details").removeAttribute("open"); fn(); }}, label)))) : null;
  return el("span", {class: "vswitch"},
    el("div", {class: "vseg", role: "group", "aria-label": "View as"},
      ...front.map(([k, label]) => el("button", {"aria-pressed": String(cur === k),
        onclick: () => pick(k)}, label))),
    more,
    el("span", {class: "vsel"}, el("span", {"aria-hidden": "true"}, (now ? now[1] : "") + " ", svgIcon(ICON_CARET)),
      fselect("View as", cur, subs, pick)));
}
