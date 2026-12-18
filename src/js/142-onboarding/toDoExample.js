/* What the pick does, told with the list's own first task. */
function toDoExample(l, st, i) {
  const b = st.pick[i], o = toDoOpen(l), t = o[0] || l.tasks[0];
  if (!t) return "";
  const more = o.length - 1, and = more > 0 ? " and " + more + " more" : "";
  const words = s => s.replace(/\[\[c\/([^\]]+)\]\]/g, "@$1");
  const shown = "“" + (b === "each" ? String(t.title).replace(TODO_TAG, "").replace(/\s{2,}/g, " ").trim()
    : words(toDoConv(t.title, st, i).text)) + (b === "tasks" && st.ctx[i] && !toDoConv(t.title, st, i).ctx ? " @" + ctxSlug(st.ctx[i]) : "") + "”";
  if (b === "each") return shown + and + (more > 0 ? " become projects" : " becomes a project") + (o.some(x => x.steps.length) ? "; their steps become tasks" : "");
  if (b === "one") return "“" + toDoBare(l.name) + "” becomes one project with " + toDoPl(o.length, "task", "tasks") + (toDoTags(t.title).length ? ", like " + shown : "");
  return shown + and + (b === "tasks" ? " go to your Journal" : " go to Someday/Maybe");
}
