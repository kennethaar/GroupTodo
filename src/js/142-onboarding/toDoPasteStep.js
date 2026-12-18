/* #576 step 1: how to get the email out of To Do, and the box to paste it
   in. Back from the cards lands here with the paste and the picks kept. */
function toDoPasteStep(text = "", st = null) {
  const ta = el("textarea", {class: "mst-ta", placeholder: "Paste the email here", "aria-label": "The email from To Do"}, text);
  const next = () => {
    if (!parseToDoMail(ta.value).lists.length) { notify("That is not a list email from To Do. Copy the whole email and try again.", "warn"); return; }
    toDoCards(ta.value, ta.value === text ? st : null);
  };
  modal({center: true, title: TODO_TITLE,
    body: el("div", {class: "mst-body"}, importBeta("To Do import problem", "Check your lists afterwards. If something looks wrong, press Undo and"),
      el("ol", {class: "impsteps"},
        el("li", {}, "In To Do, open the list, tap ⋯, then Email list. Send it to yourself."),
        el("li", {}, "Copy the whole email and paste it below. Several at once is fine.")), ta),
    foot: [el("button", {class: "btn ghost", onclick: () => openImport()}, "◂ Back"), el("div", {style: "flex:1"}),
      el("button", {class: "btn primary", onclick: next}, "Next")]});
  setTimeout(() => ta.focus(), 30);
}
