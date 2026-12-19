/* Settings › What's new › Watch: every animation the app keeps, on one stage,
   with their names under it to pick from. The news itself is in What's new of
   this version. */
function newsAllDialog() {
  const entries = newsAnimEntries(), list = el("ul", {class: "newsall"});
  const stage = newsStage(entries, list);
  if (!stage) return whatsNewDialog(newsEntries(HELP_NEWS).slice(0, 1));
  const dots = stage.querySelectorAll(".newsdots button");
  list.append(...entries.map((e, i) => el("li", {"data-news": newsAnimKey(e, e.items[0]), class: i ? "" : "newsnow"},
    el("button", {class: "textbtn", onclick: () => { dots[i].click(); stage.scrollIntoView({block: "start"}); }}, el("strong", {}, e.items[0].lead)),
    el("span", {class: "quiet"}, " · v" + e.version))));
  modal({title: "What's new", body: el("div", {class: "whatsnew"}, stage, list),
    foot: [el("button", {class: "btn ghost", onclick: () => whatsNewDialog(newsEntries(HELP_NEWS).slice(0, 1))}, "Read what's new in v" + APP_VERSION),
      el("div", {style: "flex:1"}), el("button", {class: "btn primary", onclick: closeModal}, "Close")]});
}
