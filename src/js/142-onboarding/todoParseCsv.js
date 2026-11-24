/* A To Do list as Outlook Tasks exports it, one file per list (#498). The
   columns are found by name, in English or as the file names them, so a
   file from another language still reads what it can: the subject at least.
   Returns [{name, tasks}], each task {title, steps, done, important, due,
   remind: {date, time} | null, notes}. */
function todoParseCsv(text, name) {
  const rows = csvRows(text);
  if (rows.length < 2) return [{name, tasks: []}];
  const head = rows[0].map(h => trim(h).toLowerCase());
  const col = (...names) => head.findIndex(h => names.includes(h));
  const c = {
    title: Math.max(0, col("subject", "emne", "title", "betreff", "ämne", "objet")),
    due: col("due date", "forfallsdato", "fälligkeitsdatum", "förfallodatum", "échéance"),
    remOn: col("reminder on/off"), remDate: col("reminder date"), remTime: col("reminder time"),
    doneDate: col("date completed"), status: col("status"), pri: col("priority", "prioritet", "priorität"),
    notes: col("notes", "notater", "notizen", "anteckningar"),
  };
  const get = (r, i) => i >= 0 ? trim(r[i] || "") : "";
  const monthFirst = rows.slice(1).some(r => /^\d{1,2}\/(1[3-9]|2\d|3[01])\//.test(get(r, c.due)));
  const tasks = rows.slice(1).map(r => {
    const remDate = /true|on|1/i.test(get(r, c.remOn)) || get(r, c.remDate) ? todoDate(get(r, c.remDate), monthFirst) : "";
    return {
      title: get(r, c.title), steps: [],
      done: /complete|fullført|erledigt|slutförd/i.test(get(r, c.status)) || !!get(r, c.doneDate),
      important: /^high|^høy|^hoch|^hög/i.test(get(r, c.pri)),
      due: todoDate(get(r, c.due), monthFirst),
      remind: remDate ? {date: remDate, time: (get(r, c.remTime).match(/^\d{1,2}:\d{2}/) || [""])[0].padStart(5, "0")} : null,
      notes: get(r, c.notes),
    };
  }).filter(t => t.title);
  return [{name, tasks}];
}
