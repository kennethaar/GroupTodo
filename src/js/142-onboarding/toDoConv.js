/* A title as it will read. A ticked tag becomes a context in place, the
   first one only: a task is filed under its first context. An unticked tag
   is left as the word. The task's own tag wins over the list's context,
   which says whether there is one so it can be given to the line. */
function toDoConv(title, st, i) {
  let ctx = null;
  const text = String(title).replace(TODO_TAG, (m, sp, t) => {
    if (!ctx && st.tags[i].has(t.toLowerCase())) { ctx = ctxSlug(t); return sp + "[[c/" + ctx + "]]"; }
    return sp + t;
  });
  return {text: text.replace(/\s{2,}/g, " ").trim(), ctx};
}
