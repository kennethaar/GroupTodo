/* The project reading of the Report as a CSV file, one row a project. */
function exportReportProjectsCsv(list, what) {
  const all = [...list.finished, ...list.going];
  if (!all.length) { notify("Nothing to export here.", "warn"); return; }
  const sep = csvSeparator();
  const line = cells => cells.map(v => csvCell(v, sep)).join(sep);
  const text = [line(["Project", "Customer", "State", "Finished", "Done in period", "Still to do"]),
    ...all.map(p => line([p.title, p.org, p.finished != null ? "Finished" : "Still going",
      p.finished || "", p.done, p.finished != null ? "" : p.todo]))];
  const name = "grouptodo-" + what + "-" + todayISO() + ".csv";
  downloadText(name, "\ufeff" + text.join("\r\n") + "\r\n", "text/csv;charset=utf-8");
  notify(all.length + (all.length === 1 ? " project" : " projects") + " saved as " + name + ". It opens in Excel.");
}
