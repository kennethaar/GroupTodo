/* The Quick way of a review step (#532 #533 #534), as Clarify's (#523): one
   thing at a time in its context, two answers N and T, Last: and Undo. Each
   kind keeps its own undos and skipped ones: a actions, p projects, c calendar.
   QK_VIEW[kind] = {take(what), skip(), edit()} is set by the view drawn. */
const QK = {a: {undos: [], skip: new Set()}, p: {undos: [], skip: new Set(), editing: null}, c: {undos: [], skip: new Set(), typing: null}};
const QK_VIEW = {};
/* Before an answer: the pages it may change, as they are, to put back. made: a
   page the answer made, taken away again. */
function qkPush(kind, pages, title, label) {
  const u = {pages: pages.map(([space, path]) => ({space, path, snap: inSpace(space, () => structuredClone(getPage(path)))})), title, label};
  QK[kind].undos.push(u);
  if (QK[kind].undos.length > 30) QK[kind].undos.shift();
  return u;
}
function qkUndo(kind) {
  const u = QK[kind].undos.pop();
  if (!u) { render(); return; }
  if (u.first) u.first();
  for (const {space, path, snap} of u.pages) inSpace(space, () => {
    if (!V.pages.has(path)) return;
    Object.assign(getPage(path), structuredClone(snap));
    touch(path);
  });
  for (const [space, path] of u.made || []) inSpace(space, () => { if (V.pages.has(path)) removePage(path); });
  if (u.back) u.back();
  clearMemo();
  render();
  notify("Put “" + u.title + "” back.");
}
// T or → the main answer, N or ← the other, Space skips, E edits, Backspace undoes.
window.addEventListener("keydown", e => {
  const box = document.querySelector("#content .qkview");
  if (!box || $("#modalRoot").firstChild || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
  const kind = box.dataset.kind, h = QK_VIEW[kind];
  const k = e.key.length === 1 ? e.key.toLocaleLowerCase() : e.key;
  const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  // With nothing left to ask, the last answer can still be taken back.
  if (k === "Backspace" && QK[kind].undos.length) { stop(); qkUndo(kind); return; }
  if (!h) return;
  const act = {t: "t", ArrowRight: "t", n: "n", ArrowLeft: "n"}[k];
  if (act) { stop(); if (!e.repeat) h.take(act); }
  else if (k === " ") { stop(); if (!e.repeat) h.skip(); }
  else if (k === "e" && h.edit) { stop(); h.edit(); }
}, true);
