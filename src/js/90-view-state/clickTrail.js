/* The bug button's memory: what kind of thing was clicked in the last 30
   seconds, never what it said. Only the tag, its role and the app's own
   class names are kept (no text, ids, links or values), so a task's words
   can never end up in a report. A class counts only if the app's own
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
function clickTrailOn() {
  document.addEventListener("click", ev => {
    const now = Date.now();
    CLICK_TRAIL.push({t: now, k: clickKind(ev.target)});
    while (CLICK_TRAIL.length && now - CLICK_TRAIL[0].t > 30000) CLICK_TRAIL.shift();
  }, true);
}
function clickTrailText(at = Date.now()) {
  const rows = CLICK_TRAIL.filter(c => at - c.t <= 30000)
    .map(c => "-" + Math.round((at - c.t) / 1000) + "s  " + c.k);
  return rows.length ? rows.join("\n") : "(no clicks)";
}
/* The same list in words anyone reads, for the dialog. */
function clickWord(k) {
  const tag = k.split(/[.[]/)[0];
  return /\bblk\b|outline/.test(k) ? "a task line" : /menu/.test(k) ? "a menu" : /modal|dialog/.test(k) ? "a window"
    : tag === "button" || /\[button\]/.test(k) ? "a button" : tag === "a" ? "a link"
    : /input|textarea|select/.test(tag) ? "a text box" : tag === "label" ? "a choice" : "somewhere on the page";
}
function clickTrailWords(at = Date.now()) {
  const rows = CLICK_TRAIL.filter(c => at - c.t <= 30000).map(c => Math.round((at - c.t) / 1000) + " s ago: " + clickWord(c.k));
  return rows.length ? rows.join("\n") : "No clicks yet.";
}
