/* One What's new animation in a dialog of its own (#516 follow-up), on the
   same stage as What's new: it plays once, then offers Play again. */
function newsShowOne(key) {
  const stage = NEWS_ANIM[key] && newsStage(newsAnimEntries([key]), el("div"));
  if (!stage) return;
  modal({center: true, title: "How it works", body: el("div", {class: "whatsnew"}, stage),
    foot: [el("div", {style: "flex:1"}), el("button", {class: "btn primary", onclick: closeModal}, "Got it")]});
}
