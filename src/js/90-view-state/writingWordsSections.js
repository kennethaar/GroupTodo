/* #504 the words your lines and updates use -- the update and inform notes,
   and the feelings words -- are setup, so they live in Settings › Writing,
   not among the checklists you run. */
function writingWordsSections() {
  const out = [];
  // The words around an update sheet: a page of its own kind, not a list you run.
  const editAskOwn = () => openPage(ensureAskOwn());
  out.push(section("The update note", null, el("div", {class: "card"},
    el("div", {class: "listblurb"}, "The words around the list when you ask for an update, and when you send one. " +
      "Make them more your own, or write them in another language, and pick Personalize text when you send."),
    el("div", {class: "prow"},
      el("span", {class: "st st-2"}, svgIcon(ICON_MAIL)),
      el("button", {class: "nm", style: "text-align:left", onclick: editAskOwn}, "Update note"),
      el("span", {class: "sub"}, V.pages.has(ASK_OWN_PATH) ? "personalized" : "built in"),
      el("button", {class: "btn sm ghost", onclick: editAskOwn}, "Edit text")),
    el("div", {class: "prow"},
      el("span", {class: "st st-2"}, svgIcon(ICON_MAIL)),
      el("button", {class: "nm", style: "text-align:left", onclick: () => openPage(ensureInformOwn())}, "Inform note"),
      el("span", {class: "sub"}, V.pages.has(INFORM_OWN_PATH) ? "personalized" : "built in"),
      el("button", {class: "btn sm ghost", onclick: () => openPage(ensureInformOwn())}, "Edit text")))));
  // The words a = line offers: the Feelings Wheel until you make them your own (#214).
  const editFeelings = () => openPage(ensureFeelings());
  out.push(section("Feelings", null, el("div", {class: "card"},
    el("div", {class: "listblurb"}, "The words offered as you type a feeling on a = line, from a broad feeling to a closer one. " +
      "Add your own, or write them in another language."),
    el("div", {class: "prow"},
      el("span", {class: "st st-2"}, "="),
      el("button", {class: "nm", style: "text-align:left", onclick: editFeelings}, "Feelings"),
      el("span", {class: "sub"}, V.pages.has(FEELINGS_PATH) ? "your own" : "Feelings Wheel, built in"),
      el("button", {class: "btn sm ghost", onclick: editFeelings}, "Edit words")))));

  return out;
}
