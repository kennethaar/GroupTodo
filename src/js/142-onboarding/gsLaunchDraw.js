/* Getting started at the foot of the sidebar: "N of 10" and a bar, opening
   the list. When the last thing is done, one line, and it goes for good. */
function gsLaunchDraw() {
  let box = $("#gsBox");
  if (!gsOn()) { if (box) box.remove(); GS_OPEN = false; return; }
  const all = [...GS_JOBS, ...GS_RULES], got = all.filter(j => gsDone(j.k)).length;
  if (got === all.length) {
    PREF.set("gs", "0"); GS_OPEN = false; GS_CARD = null; GS_FORCE = null;
    if (box) box.remove();
    notify("Getting started is done. Help is under ? on every page.");
    return;
  }
  if (!box) { box = el("div", {id: "gsBox", class: "gsbox"}); $("#syncRow").before(box); }
  const launch = el("button", {id: "gsLaunch", class: "gslaunch", type: "button",
    "aria-expanded": String(GS_OPEN), "aria-controls": "gsPanel",
    onclick: () => { GS_OPEN = !GS_OPEN; gsLaunchDraw(); }},
    el("span", {class: "gsltxt"}, el("b", {}, "Getting started"), " · " + got + " of " + all.length),
    el("span", {class: "pbar", "aria-hidden": "true"}, el("i", {style: "width:" + Math.round(100 * got / all.length) + "%"})));
  const panel = GS_OPEN ? gsPanel() : null;
  box.replaceChildren(...(panel ? [panel] : []), launch);
  if (panel) panel.style.bottom = Math.round(innerHeight - launch.getBoundingClientRect().top + 6) + "px";
}
