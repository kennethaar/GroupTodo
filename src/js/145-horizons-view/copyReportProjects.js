/* The project reading of the Report as text, for a status mail: what was
   closed, then what is under way and how far it got. */
function copyReportProjects(list, window_, who) {
  const n = list.finished.length + list.going.length;
  const lines = ["Projects worked on " + window_ + (who ? " by " + who : "") + " (" + n + ")", ""];
  if (list.finished.length) {
    lines.push("## Finished (" + list.finished.length + ")");
    for (const p of list.finished) lines.push("- " + p.title + (p.finished ? "  - finished " + p.finished : ""));
    lines.push("");
  }
  if (list.going.length) {
    lines.push("## Still going (" + list.going.length + ")");
    for (const p of list.going) lines.push("- " + p.title + "  - " + p.done + " done, " + p.todo + " to do");
    lines.push("");
  }
  copyText(lines.join("\n"), n + " project(s) copied.");
}
