/* A Microsoft To Do list sent as email (#576), pasted in: a header line per
   list (its emoji and name), ⬜ open and ✅ done tasks, steps indented under
   them, and "Notes: " (in the To Do language) whose following lines start at
   the margin. A heading such as "Completed" before the done tasks is skipped.
   Nothing here knows the words; it goes by markers and layout.
   Gives {lists: [{name, tasks}], skipped}; no lists when it is no such email. */
function parseToDoMail(text) {
  const lines = String(text || "").replace(/\r/g, "").replace(/\u00a0/g, " ").split("\n");
  const TOP = /^([⬜✅])\uFE0F?\s*(.*)$/u;
  const STEP = /^(?:\t| {2,})\s*([⬜✅])\uFE0F?\s*(.*)$/u;
  const NOTE = /^(?:\t| {2,})\s*([^\s:⬜✅][^:]{0,30}):[ \t]?(.*)$/u;
  const lists = [], skipped = [];
  let list = null, task = null, notes = null;
  const endNotes = () => {
    if (task && notes) { while (notes.length && !notes.at(-1).trim()) notes.pop(); task.notes = notes.join("\n"); }
    notes = null;
  };
  const nextAt = i => { for (let j = i + 1; j < lines.length; j++) if (lines[j].trim()) return j; return -1; };
  const doneTop = j => j >= 0 && j < lines.length && (lines[j].match(TOP) || [])[1] === "✅";
  const plain = j => j >= 0 && lines[j].trim() && !TOP.test(lines[j]) && !STEP.test(lines[j]);
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    let m;
    if ((m = l.match(TOP))) {
      endNotes();
      if (!list) lists.push(list = {name: "", tasks: []});
      list.tasks.push(task = toDoTask(m[2], m[1] === "✅"));
      continue;
    }
    if ((m = l.match(STEP))) {
      endNotes();
      if (task) task.steps.push({title: m[2].trim(), done: m[1] === "✅"}); else skipped.push(l.trim());
      continue;
    }
    if (task && !notes && (m = l.match(NOTE))) { notes = [m[2]]; continue; }
    if (!l.trim()) { if (notes) notes.push(""); continue; }
    const afterBlank = i === 0 || !lines[i - 1].trim(), j = nextAt(i);
    // The heading over the done tasks: after a blank line, right above the first ✅ task.
    if (afterBlank && j === i + 1 && doneTop(j) && list && !list.tasks.some(t => t.done)) { endNotes(); continue; }
    // A list's header: a blank line under it, then a task or the done heading.
    // Inside a note only a line that starts with a symbol or has no small letters counts.
    const isHead = afterBlank && j > i + 1 && (TOP.test(lines[j]) || (plain(j) && doneTop(j + 1)))
      && (!notes || /^[^\p{L}\p{N}]/u.test(l.trim()) || !/\p{Ll}/u.test(l));
    if (isHead) { endNotes(); task = null; lists.push(list = {name: l.trim(), tasks: []}); continue; }
    if (notes) { notes.push(l); continue; }
    if (list) skipped.push(l.trim());
  }
  endNotes();
  return {lists: lists.filter(x => x.tasks.length), skipped};
}
