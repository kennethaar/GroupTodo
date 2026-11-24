/* #496 More: the places that wait until wanted, in one fold before the foot.
   Open while you are in one of them, or when you left it open. */
function navMore(nav, box, here) {
  if (!box.childElementCount || box.isConnected) return;
  const open = here || PREF.get("nav.moreOpen", "0") === "1";
  const n = box.querySelectorAll(":scope > .nav-item").length;
  nav.append(el("button", {class: "nav-item small navmorebtn", "aria-expanded": String(open),
    title: open ? "Fold these away" : "Organisations, pages, horizons, routines and more",
    onclick: () => { PREF.set("nav.moreOpen", open ? "0" : "1"); renderNav(); }},
    el("span", {class: "ic bw"}, svgIcon(open ? ICON_CARET : ICON_CHEVRON_RIGHT)),
    el("span", {class: "lbl"}, "More"),
    el("span", {class: "cnt q"}, String(n))));
  box.hidden = !open;
  nav.append(box);
}
