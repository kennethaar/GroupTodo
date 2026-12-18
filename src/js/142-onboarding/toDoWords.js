/* The words of a To Do list for the import: its name as written in a
   sentence ("📋 PROJECTS" → "📋 Projects"), the same without its emoji, the
   #tags of a title, the tags of the tasks that come along (the open ones, and
   the done ones when asked for), and a list's open tasks. */
const toDoNice = n => String(n).replace(/^(\P{L}*)(.*)$/u, (m, a, b) => a + b.charAt(0) + b.slice(1).toLowerCase());
const toDoBare = n => toDoNice(n).replace(/^\P{L}*/u, "");
const toDoTags = s => [...String(s).matchAll(TODO_TAG)].map(m => m[2]);
const toDoListTags = (l, withDone = false) => [...new Set(l.tasks.filter(t => withDone || !t.done).flatMap(t => [t.title, ...t.steps.map(x => x.title)]).flatMap(toDoTags).map(x => x.toLowerCase()))];
const toDoOpen = l => l.tasks.filter(t => !t.done);
const toDoPl = (n, one, many) => n + " " + (n === 1 ? one : many);
