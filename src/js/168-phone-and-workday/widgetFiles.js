/* Every context's widget file in one area, parents and sub contexts alike:
   its next actions as in Next (no waiting-for, someday or held), a parent's
   with its sub contexts', overdue and due today first, at most WIDGET_MAX.
   And which line is which, for the ticks to find their way back (#474). */
function widgetFiles(rec) {
  const today = todayISO();
  const acts = nextActions().filter(a => (a.space || V.space) === rec.name);
  /* c/Computer and c/computer are one context here, spelled as its page is:
     two files that differ only in case are one file on a phone, which made
     "@computer (1).md" instead, one more at every start. */
  const named = new Map();
  const add = c => {
    const s = c.split("/");
    for (let i = 1; i <= s.length; i++) {
      const name = s.slice(0, i).join("/"), low = name.toLowerCase();
      if (!named.has(low)) named.set(low, name);
    }
  };
  for (const p of rec.pages.keys()) if (isContextPath(p)) add(ctxNameOf(p));
  for (const a of acts) if (a.context) add(a.context);
  const under = (a, ctx) => {
    const c = (a.context || "").toLowerCase(), low = ctx.toLowerCase();
    return c === low || c.startsWith(low + "/") || inContext(a, ctx, true);
  };
  const soon = a => a.due && a.due <= today ? a.due : "9999-99-99";
  const files = new Map(), ids = {};
  for (const ctx of [...named.values()].sort()) {
    const rows = acts.filter(a => under(a, ctx))
      .sort((x, y) => soon(x).localeCompare(soon(y)))
      .slice(0, WIDGET_MAX).map(a => ({a, t: widgetLine(a, ctx)}));
    const {file, head} = widgetName(ctx);
    files.set(file, [head, "", ...(rows.length ? rows.map(r => "- [ ] " + r.t) : ["Nothing to do here right now."]), ""].join("\n"));
    ids[file] = rows.map(r => ({t: r.t, p: r.a.path, k: r.a.block.title}));
  }
  return {files, ids};
}
