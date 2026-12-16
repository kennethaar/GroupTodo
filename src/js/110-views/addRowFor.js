/* #494 "+ Add a person" and the like: the + New of a list as a row at the top
   of the list, as "+ Add a task" is on Next. Typing a name and pressing Enter
   makes it and keeps you on the list; Enter on an empty row opens the old
   dialog (onclick). The row is built in the heading and moves itself under
   the heading's filter bar once the view is drawn. */
const ADD_BY_NAME = {
  person: n => createLinkedPages("[[p/" + n + "]]"),
  organisation: n => createLinkedPages("[[o/" + n + "]]"),
  context: n => createLinkedPages("[[c/" + ctxSlug(n) + "]]"),
  project: n => { createProjectFlow(n); return "flow"; },
  note: n => { createZettel(n); },
};
function addRowFor(what, onclick, {lift = true} = {}) {
  const label = "Add " + (/^[aeiou]/i.test(what) ? "an " : "a ") + what;
  const input = el("input", {type: "text", autocomplete: "off", spellcheck: "true", placeholder: label, "aria-label": label});
  input.addEventListener("keydown", e => {
    if (e.key === "Escape") { input.value = ""; input.blur(); return; }
    if (e.key !== "Enter") return;
    e.preventDefault();
    const name = trim(input.value);
    if (!name || !ADD_BY_NAME[what]) {
      // No maker by name: open the dialog with what was typed already in it.
      input.value = ""; onclick();
      const box = name && document.querySelector("#modalRoot input:not([type=hidden])");
      if (box && !box.value) { box.value = name; box.dispatchEvent(new Event("input", {bubbles: true})); }
      return;
    }
    input.value = "";
    if (ADD_BY_NAME[what](name) === "flow") return;
    render();
    notify("Added " + name + ".", "info");
    const again = $("#content .addrow input");
    if (again) again.focus();
  });
  const row = el("label", {class: "addrow addlift"}, el("span", {class: "addplus", "aria-hidden": "true"}, "+"), input);
  return lift ? liftRow(row) : row;
}
/* Built in the heading; once the view is drawn it moves under what still
   belongs to the heading -- a book's subtitle and synopsis -- and under the
   filter bar, so it stands right above the list it adds to. */
function liftRow(row) {
  queueMicrotask(() => {
    const wrap = row.closest(".wrap");
    if (!wrap) return;
    const bars = wrap.querySelectorAll(":scope > .booksub, :scope > .booksyn, :scope > .fbar, :scope > .nfold, :scope > .chips");
    const after = bars.length ? bars[bars.length - 1] : row.closest(".vhead");
    if (after) after.after(row);
  });
  return row;
}

/* #494 Waiting for: type what you are owed, Enter, then pick who has it. */
function waitAddRow() {
  const input = el("input", {type: "text", autocomplete: "off", spellcheck: "true",
    placeholder: "Add what you are waiting for", "aria-label": "Add what you are waiting for"});
  input.addEventListener("keydown", e => {
    if (e.key === "Escape") { input.value = ""; input.blur(); return; }
    if (e.key !== "Enter") return;
    e.preventDefault();
    const raw = trim(input.value);
    if (!raw) return;
    // The line is made only once someone has it: cancel leaves the words in the row.
    const make = who => {
      input.value = "";
      const made = captureLine(raw);
      if (!made) return;
      if (who && !made.who) { assignBlock(made.path, made.block, who); touch(made.path); }
      notify("Waiting for " + (made.who || who) + ".");
      render();
    };
    if (readMarks(raw).who) { make(null); return; }
    const names = [...new Set(dirPagesInVisible("person").map(r => inSpace(r.space, () => pageTitle(r.path))))].sort();
    pickName({title: "Who has it?", items: names, prefix: "p", onPick: n => { if (n) make(n); }});
  });
  return liftRow(el("label", {class: "addrow addlift"}, el("span", {class: "addplus", "aria-hidden": "true"}, "+"), input,
    el("span", {class: "addwhere", title: "Where the line lands"}, "Journal")));
}

/* #494 a "+ goal" or "+ New area" button as an add row on top of its card. */
function addBtnRow(label, onclick) {
  return el("button", {class: "addrow addbtn", type: "button", onclick},
    el("span", {class: "addplus", "aria-hidden": "true"}, "+"), el("span", {class: "addlabel"}, label));
}
