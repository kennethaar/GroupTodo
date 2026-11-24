/* "+ Add a task" at the top of a list (#494): add where you are. The task
   lands in the list in view -- a project's page, a context, or today's page
   from Next -- read like the capture bar (a date, @context, #project). The
   caret stays in the row, so a few can be typed one after another.
   to: {path} a project's page, {context} a context, {project: true} the row
   on Projects, which makes a project instead. */
function addTaskRow(to = {}) {
  const where = to.project || to.note ? "" : to.path ? pageTitle(to.path) : to.context ? "@" + to.context : "Today";
  const input = el("input", {type: "text", autocomplete: "off", spellcheck: "false",
    placeholder: to.project ? "Add a project" : to.note ? "Add a note" : "Add a task",
    "aria-label": to.project ? "Add a project" : to.note ? "Add a note: its title" : "Add a task to " + where});
  if (!to.project && !to.note) attachSuggest(input, {dates: true});
  input.addEventListener("keydown", e => {
    if (!to.project && !to.note && suggestKey(e)) return;
    if (e.key === "Escape") { input.value = ""; input.blur(); return; }
    if (e.key !== "Enter") return;
    e.preventDefault();
    const raw = trim(input.value);
    if (!raw) return;
    input.value = "";
    if (to.project) { createProjectFlow(raw); return; }
    // #505 on Pages the row makes a note with that title, and opens it.
    if (to.note) { const p = createZettel(raw); openPage(p); return; }
    const made = captureLine(raw, to);
    render();
    const again = $("#content .addrow input");
    if (again) again.focus();
    if (made) capturedSay(made);
  });
  return el("label", {class: "addrow"}, el("span", {class: "addplus", "aria-hidden": "true"}, "+"), input,
    where ? el("span", {class: "addwhere", title: "Where the task lands"}, where) : null);
}
