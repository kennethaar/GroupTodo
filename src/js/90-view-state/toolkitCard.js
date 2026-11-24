/* Your toolkit (#497): the ladder Lists → Organise → Outline → Present, each
   with Turn on or Turn off and a Tour, and Book beside it. On Today it shows
   while a level is still off, until put away; in Settings it always leads. */
function toolkitCard(where) {
  const lvl = (l, step) => {
    const on = kitOn(l.id), always = l.id === "lists";
    return el("div", {class: "kitlvl" + (on ? " on" : ""), data: {kit: l.id}},
      el("div", {class: "kitname"}, step ? el("span", {class: "kitstep", "aria-hidden": "true"}, step) : null, l.name,
        on ? el("span", {class: "kitstate"}, always ? "Always on" : "On") : null),
      el("div", {class: "kitwhat"}, l.what),
      el("div", {class: "kitacts"},
        always ? null : el("button", {class: "btn sm" + (on ? " ghost" : " primary"), onclick: () => setKit(l.id, !on)}, on ? "Turn off" : "Turn on"),
        el("button", {class: "textbtn", onclick: () => openHelp(l.topic)}, "Tour")));
  };
  return el("section", {class: "toolkitcard", "aria-label": "Your toolkit"},
    el("div", {class: "kithead"},
      el("h3", {}, "Your toolkit"),
      el("span", {class: "kitsub"}, "Turn on more when you want it. Nothing you wrote changes."),
      where === "today" ? el("button", {class: "iconbtn", title: "Put away (it stays in Settings)", "aria-label": "Put away",
        onclick: () => { PREF.set("kit.cardHidden", "1"); render(); }}, svgIcon(ICON_CLOSE)) : null),
    el("div", {class: "kitladder"}, ...KIT_LEVELS.map((l, i) => lvl(l, String(i + 1)))),
    el("div", {class: "kitaddons"}, ...KIT_ADDONS.map(l => lvl(l, null))));
}
