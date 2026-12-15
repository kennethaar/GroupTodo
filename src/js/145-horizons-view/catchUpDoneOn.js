/* A task Catch up marks done, on the day it was done (#516 follow-up): ticked
   as by hand, then the stamps the tick wrote today -- CLOSED::, done_by:: and the end of Added::
   -- moved to that day, done_by:: at noon UTC, so the Report counts it there. */
function catchUpDoneOn(path, b, day) {
  setBlockState(path, b, "DONE");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "") || day >= todayISO()) return b;
  const closed = blockProp(b, "CLOSED");
  if (closed) setBlockProp(b, "CLOSED", closed.replace(/\d{4}-\d{2}-\d{2}/, day));
  else setBlockProp(b, "CLOSED", "[[" + day + "]]");
  const by = blockProp(b, "done_by");
  if (by) setBlockProp(b, "done_by", by.replace(/\d{4}-\d{2}-\d{2}T[\d:.]+Z?/, day + "T12:00:00Z"));
  const raw = blockProp(b, "Added") || "", added = addedDate(b);
  if (added && raw.includes("- [[" + todayISO() + "]]"))
    setBlockProp(b, "Added", raw.replace(/\s*-\s*\[\[\d{4}-\d{2}-\d{2}\]\].*$/, "")
      + " - [[" + day + "]] = " + Math.max(0, dateDiffDays(added, day) ?? 0) + " days");
  return b;
}
