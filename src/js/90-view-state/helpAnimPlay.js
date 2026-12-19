/* A help topic's animation (HELP_ANIM) in a dialog of its own: what it shows,
   ▶ Play, then Play again. */
function helpAnimPlay(id) {
  const own = HELP_ANIM[id], script = NEWS_ANIM[own] || own;
  if (!script) return;
  const stage = newsStage([{version: "", items: [{lead: HELP[id].title, script}]}], el("div"));
  modal({center: true, title: HELP[id].title, body: el("div", {class: "whatsnew"}, stage),
    foot: [el("div", {style: "flex:1"}), el("button", {class: "btn primary", onclick: closeModal}, "Got it")]});
}
