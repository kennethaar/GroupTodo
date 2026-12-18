/* The bug button's memory: where the last 30 seconds' clicks were, what kind
   of thing was there and which functions it ran, never what it said. Only the
   tag, its role, the app's own class names and function names are kept (no
   text, ids, links or values), so a task's words can never end up in a report. A class counts only if the app's own
   stylesheet names it, so a class ever built from a word is left out. */
let APP_CLASSES = null;
function appClasses() {
  if (APP_CLASSES) return APP_CLASSES;
  APP_CLASSES = new Set();
  const walk = rules => { for (const r of rules) {
    if (r.selectorText) for (const m of r.selectorText.matchAll(/\.([a-z][a-z0-9-]*)/gi)) APP_CLASSES.add(m[1]);
    if (r.cssRules) walk(r.cssRules);
  } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} }
  return APP_CLASSES;
}
const CLICK_TRAIL = [];
function clickKind(t) {
  const e = t.closest && t.closest("button,a,input,select,textarea,label,summary,[role],[data-link],.blk");
  if (!e) return "page";
  const cls = [...e.classList].filter(c => appClasses().has(c)).slice(0, 3).join(".");
  const role = e.getAttribute("role");
  return e.tagName.toLowerCase() + (role ? "[" + role + "]" : "") + (cls ? "." + cls : "");
}
/* The functions a click runs, by name: the handler's own, else the ones its
   code calls. Read from the app's code, so no value is ever in it. */
function clickRan(t) {
  let n = t;
  while (n && !ON_CLICK.has(n)) n = n.parentElement;
  const f = n && ON_CLICK.get(n);
  if (!f) return "";
  if (f.name && f.name !== "onclick") return f.name;
  const skip = new Set(["if", "for", "while", "switch", "catch", "return", "function", "async", "el", "setTimeout"]);
  const calls = [...String(f).matchAll(/(?<![.\w$])([A-Za-z_]\w*)\(/g)].map(m => m[1]).filter(x => !skip.has(x));
  return [...new Set(calls)].slice(0, 4).join(", ");
}
/* The screen a click was on: the app's own names for it, never a page's. */
function trailView() {
  const view = VIEWS[state.view] ? state.view : "other", sub = SUBS[state.view] ? subNow() : "";
  return view + (sub ? ", " + sub : "");
}
/* The app's functions in an error's stack, innermost first. Names and places
   in this file only: not the message, which can quote a title or a path. */
function stackNames(err, n = 3) {
  return String(err && err.stack || "").split("\n").map(l => {
    const m = /^\s*at (?:async )?([A-Za-z_$][\w$]*) \(/.exec(l) || /^([A-Za-z_$][\w$]*)@/.exec(l);
    return m && {name: m[1], at: (/:(\d+:\d+)\)?\s*$/.exec(l) || [])[1] || ""};
  }).filter(Boolean).slice(0, n);
}
function trailAdd(row) {
  const now = Date.now();
  CLICK_TRAIL.push({t: now, view: trailView(), ...row});
  while (CLICK_TRAIL.length && now - CLICK_TRAIL[0].t > 30000) CLICK_TRAIL.shift();
}
/* A window is told by the function that opened it: its title can be a task. */
function trailWindow() {
  const by = stackNames(new Error(), 9).map(x => x.name).find(x => x !== "trailWindow" && x !== "modal");
  trailAdd({k: "window opened" + (by ? " by " + by : "")});
}
const ERROR_TRAIL = [];
function trailError(err) {
  const kind = /^[A-Za-z]{0,30}Error$/.test(err && err.name || "") ? err.name : "Error";
  ERROR_TRAIL.push({t: Date.now(), k: kind + stackNames(err).map(x => " in " + x.name + (x.at ? " " + x.at : "")).join(",")});
  if (ERROR_TRAIL.length > 5) ERROR_TRAIL.shift();
}
function clickTrailOn() {
  document.addEventListener("click", ev => trailAdd({k: clickKind(ev.target), ran: clickRan(ev.target),
    at: ev.detail ? Math.round(ev.clientX) + ", " + Math.round(ev.clientY) : "keyboard"}), true);
  addEventListener("error", ev => { if (ev.error) trailError(ev.error); });
  addEventListener("unhandledrejection", ev => trailError(ev.reason));
}
function clickTrailText(at = Date.now()) {
  const rows = CLICK_TRAIL.filter(c => at - c.t <= 30000)
    .map(c => Math.round((at - c.t) / 1000) + " s ago  " + (c.at ? "(" + c.at + ")  " : "") + c.k + (c.ran ? "  ran " + c.ran : "")
      + (c.view ? "  on " + c.view : ""));
  return rows.length ? rows.join("\n") : "(no clicks)";
}
