/* "+ Add a task" (#494): add where you are. The task lands in the list in
   view -- a context gets that context, Next puts it on today's Journal --
   read like the capture bar (a date, @context, #project). The caret stays in
   the row, so a few can be typed one after another.
   to: {context} a context, {} Next; label names where, when the screen shows
   another place (a past or coming Journal day adds to today). */
function addTaskRow(to = {}) {
  const where = to.label || (to.context ? "@" + to.context : to.path ? pageTitle(to.path) : to.who || "Journal");
  const input = el("input", {type: "text", autocomplete: "off", spellcheck: "true",
    placeholder: to.placeholder || (to.who ? (ADD_MINE.name === to.who && ADD_MINE.mine ? "Add a task for you, about " : "Add a task for ") + firstNameOf(to.who) : "Add a task"), "aria-label": "Add a task to " + where});
  attachSuggest(input, {dates: true});
  capturePaste(input, to);
  input.addEventListener("keydown", e => {
    if (suggestKey(e)) return;
    if (e.key === "Escape") { input.value = ""; input.blur(); return; }
    if (e.key !== "Enter") return;
    e.preventDefault();
    const raw = trim(input.value);
    if (!raw) return;
    input.value = "";
    /* On a person's page the switch says who does it (krug): theirs is handed
       to them; yours names them, so it shows on their page. */
    const mine = to.who && ADD_MINE.name === to.who && ADD_MINE.mine;
    const typed = mine && !raw.toLowerCase().includes(to.who.toLowerCase()) ? raw + " [[p/" + to.who + "]]" : raw;
    const made = captureLine(typed, to.who ? {} : to);
    if (made && to.who && !mine && !made.who) { assignBlock(made.path, made.block, to.who); touch(made.path); }
    render();
    const again = $("#content .addrow input");
    if (again) again.focus();
    if (!made) return;
    if (made.when.length) offerKeepWords(made.when, made.path);
    /* Theirs is a waiting-for only for someone outside the area; somebody
       here gets it as their own next action (assignBlock), so say which. */
    else notify(to.who ? (mine ? "Added to your tasks." : made.block.state === "WAIT" ? "Added to Waiting for." : "Added to " + firstNameOf(to.who) + "'s next actions.") : "Added to " + (to.context ? "@" + to.context : to.path ? pageTitle(to.path) : to.label || "the Journal") + ".", "info", {label: "Undo", run: () => {
      const page = getPage(made.path);
      if (page && removeBlockFrom(page, made.block)) { touch(made.path); render(); }
    }});
  });
  return el("label", {class: "addrow"}, el("span", {class: "addplus", "aria-hidden": "true"}, "+"), input,
    // The page's own title already says where a task on it lands.
    to.who ? whoSwitch(to.who) : (to.path || to.hideWhere) ? null : el("span", {class: "addwhere", title: "Where the task lands"}, where));
}
/* Ingrid does · I do: who a task added on a person's page is for. Kept while
   you add on that page; a new person starts on theirs. */
let ADD_MINE = {name: "", mine: false};
function whoSwitch(name) {
  if (ADD_MINE.name !== name) ADD_MINE = {name, mine: false};
  const first = firstNameOf(name);
  const btn = (mine, label) => el("button", {type: "button", "aria-pressed": String(ADD_MINE.mine === mine),
    onclick: e => { e.preventDefault(); ADD_MINE.mine = mine; const g = e.currentTarget.parentNode;
      for (const b of g.children) b.setAttribute("aria-pressed", String(b === e.currentTarget));
      const i = g.closest(".addrow").querySelector("input"); i.placeholder = mine ? "Add a task for you, about " + first : "Add a task for " + first; i.focus(); }}, label);
  return el("span", {class: "whoswitch", role: "group", "aria-label": "Who does it"}, btn(false, first + " does"), btn(true, "I do"));
}
