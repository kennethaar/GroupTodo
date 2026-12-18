/* What a list becomes, guessed from its layout and your own contexts, never
   from its name: a list named after a context you have is tasks in that
   context; mostly tagged tasks are tasks to do; mostly tasks with steps or
   notes are projects; anything else is one project. */
function toDoHaveCtx(l) {
  const n = toDoBare(l.name).toLowerCase();
  return contextList().find(c => c.toLowerCase() === n) || null;
}
function toDoGuess(l) {
  const open = toDoOpen(l);
  if (toDoHaveCtx(l)) return "tasks";
  if (!open.length) return "one";
  if (open.filter(t => toDoTags(t.title).length).length * 2 >= open.length) return "tasks";
  return open.filter(t => t.steps.length || t.notes).length * 2 >= open.length ? "each" : "one";
}
