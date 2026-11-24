/* Lists pasted from To Do or typed (#498): one task per line; an indented
   line is a step of the task above (a leading - or • is dropped); a
   line ending in : starts a new list with that name; ★ or (!) marks it
   important; a leading ☐ ○ ✓ ✔ [x] says done or not. Without a header the
   tasks go to `name`. Returns the same shape as todoParseCsv. */
function todoParsePaste(text, name) {
  const lists = [];
  let cur = null;
  const list = n => { cur = {name: n, tasks: []}; lists.push(cur); return cur; };
  for (const raw of String(text || "").replace(/\r\n?/g, "\n").split("\n")) {
    if (!trim(raw)) continue;
    const indented = /^(\s{2,}|\t)/.test(raw);
    let line = trim(raw);
    if (!indented && /:$/.test(line) && line.length < 80) { list(trim(line.slice(0, -1))); continue; }
    if (!cur) list(name);
    let done = false;
    const mark = /^(☐|○|◯|✓|✔|☑|\[ \]|\[x\])\s*/i.exec(line);
    if (mark) { done = /✓|✔|☑|\[x\]/i.test(mark[1]); line = line.slice(mark[0].length); }
    line = line.replace(/^[-•*]\s+/, "");
    const important = /★|\(!\)/.test(line);
    line = trim(line.replace(/\s*(★|\(!\))\s*/g, " "));
    if (!line) continue;
    const last = cur.tasks[cur.tasks.length - 1];
    if (indented && last) last.steps.push(line);
    else cur.tasks.push({title: line, steps: [], done, important, due: "", remind: null, notes: ""});
  }
  return lists.filter(l => l.tasks.length);
}
