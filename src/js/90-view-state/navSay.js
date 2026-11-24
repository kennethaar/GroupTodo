/* #496 a place arrives with its reason: one line under it the first time,
   with Got it (the note goes) and Hide (the place goes, as Settings › Sidebar
   would hide it). */
function navSay(it) {
  if (!it.why || !navList("nav.new").includes(it.id)) return null;
  const done = () => PREF.set("nav.new", JSON.stringify(navList("nav.new").filter(x => x !== it.id)));
  return el("div", {class: "navsay", role: "status"}, it.why,
    el("span", {class: "navsay-acts"},
      el("button", {class: "textbtn", onclick: () => { done(); renderNav(); }}, "Got it"),
      el("button", {class: "textbtn", onclick: () => { done(); saveSidebar(navOrder(), new Set([...navHidden(), it.id])); renderNav(); }}, "Hide")));
}
