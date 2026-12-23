/* Review actions, Quick (#532): one action at a time in its page, and only
   what it lacks, the verb and then the context. T takes the likeliest, N
   picks another from a short list. A chosen answer is written on the line. */
function viewQuickActions(head) {
  const fs = Object.fromEntries(actFields().map(f => [f.k, f]));
  const lacks = r => ["verb", "context"].filter(k => !fs[k].filled(r));
  const all = actDeck().filter(r => lacks(r).length).sort((x, y) => (y.age ?? -1) - (x.age ?? -1));
  const back = all.filter(r => QK.a.skip.has(solKey(r)));
  const deck = all.filter(r => !back.includes(r)).concat(back);
  const c = el("div", {class: "wrap clquick aqquick qkview", data: {kind: "a"}},
    vhead("Weekly review", deck.length ? deck.length + (deck.length === 1 ? " action" : " actions") + " without a verb or context"
      : "Review actions", viewSeg("review")),
    el("div", {class: "qcbar"}, qkMode("actions.quick", "Review actions with")));
  if (!deck.length) {
    QK_VIEW.a = null;
    c.append(emptyCard(el("b", {}, "Every action starts with a verb and has a context."), el("br"), el("br"),
      el("button", {class: "btn primary", onclick: () => go("review", {sub: "projects"})}, "On to the projects ›"), qkLast("a") || ""));
    return c;
  }
  const r = deck[0], f = fs[lacks(r)[0]];
  const ranked = solRanked(r, f, f.opts(r), () => false);
  /* A line that starts with a word the lexicon does not know is asked about
     that word first: "Is “Give” what you do?" Enter learns it, A adds another
     verb. Never a second verb put in front of the first (#556). */
  const own = f.k === "verb" ? actOwnVerb(r) : null;
  const best = own ? ["teach:" + own] : ranked[0];
  const more = (own ? ranked : ranked.slice(1)).slice(0, 5);
  const bare = plainTitle(r.block.title).replace(/\s+$/, "");
  const say = v => f.k === "verb" ? capitalise(v) + " " + bare : "@" + v;
  const take = v => {
    const u = qkPush("a", [[r.space, r.path]], bare, f.k === "verb" ? capitalise(v.replace(/^teach:/, "")) : "@" + v);
    u.back = () => QK.a.skip.delete(solKey(r));
    f.pick(r, v);
    inS(r, () => touch(r.path));
    clearMemo();
    render();
  };
  const other = () => {
    chipMenu(f.k === "verb" ? "Another verb" : "Another context", bare, [
      ...more.map(([v, label], i) => [String(i + 1), label, f.k === "verb" ? (v.startsWith("teach:") ? f.sub(r, v) : say(v)) : f.sub(r, v), () => take(v)]),
      [String(more.length + 1), f.k === "verb" ? "Reword the line…" : "New context…", null, () => promptInput({
        title: f.k === "verb" ? "Reword the line" : "New context",
        label: f.k === "verb" ? "Start with what you physically do" : "Name (no @, e.g. phone, errand, home/kitchen)",
        value: f.k === "verb" ? r.block.title : "", cta: "Save",
        onSave: name => {
          if (!trim(name || "")) return;
          const u = qkPush("a", [[r.space, r.path]], bare, f.k === "verb" ? "reworded" : "@" + trim(name));
          u.back = () => QK.a.skip.delete(solKey(r));
          f.make(r, trim(name));
          inS(r, () => touch(r.path)); clearMemo(); render();
        }})],
    ]);
  };
  QK_VIEW.a = {
    take: what => what === "t" && best ? take(best[0]) : other(),
    skip: () => { QK.a.skip.add(solKey(r)); render(); },
    edit: () => { CL.editing = r.block.id; render(); },
  };
  const heading = /^\d{4}-\d{2}-\d{2}$/.test(baseName(r.path)) ? dayLong(baseName(r.path)) : inS(r, () => pageTitle(r.path));
  /* The pill in front of each to do in the box, as on the page: one seen to
     be done already is ticked here, and leaves the questions; Undo puts it back. */
  const tick = k => {
    const done = k.state === "DONE", words = plainTitle(k.title || "");
    return el("button", {class: "tick", type: "button", data: {state: k.state},
      title: done ? "Done. Click to undo" : "Mark done", "aria-label": (done ? "Undo done: " : "Mark done: ") + words,
      onclick: e => tickTap(e.currentTarget, () => {
        qkPush("a", [[r.space, r.path]], words, done ? "to do" : "done");
        inS(r, () => setBlockState(r.path, k, done ? "TODO" : "DONE"));
        clearMemo();
        render();
      })}, ...tickParts(k.state, k));
  };
  const out = inS(r, () => qcOutline(r.path, r.block, heading, tick));
  const missing = lacks(r);
  c.append(...[out,
    own ? el("p", {class: "aqask"}, "Is ", el("b", {translate: "no"}, "“" + capitalise(own) + "”"), " what you do?",
      missing.length > 1 ? " · then a context" : "")
      : el("p", {class: "aqask"}, "Missing: ", el("b", {}, f.k === "verb" ? "a verb" : "a context"),
        missing.length > 1 ? " · then a context" : ""),
    el("div", {class: "qcdock"},
      qkBig(QK_KEYS.a[1], own ? "No, add a verb…" : f.k === "verb" ? "Another verb…" : "Another context…",
        more.slice(0, 4).map(([v, label]) => v.startsWith("teach:") ? capitalise(v.slice(6)) : label).join(", "), () => QK_VIEW.a.take("n")),
      own ? qkBig(QK_KEYS.a[0], "Yes, “" + capitalise(own) + "” is a verb", "learned for every line", () => QK_VIEW.a.take("t"), true)
      : best ? qkBig(QK_KEYS.a[0], f.k === "verb" ? capitalise(best[0]) : "@" + best[0],
        f.k === "verb" ? "“" + say(best[0]) + "”" : f.sub(r, best[0]), () => QK_VIEW.a.take("t"), true) : null),
    qkLast("a"),
    el("p", {class: "qcmore"},
      el("button", {class: "textbtn", title: "Space", onclick: () => QK_VIEW.a.skip()}, "Skip this action ›"), " · ",
      el("button", {class: "textbtn", onclick: () => inS(r, () => openBlockAt(r.space, r.path, r.block))}, "Open the page"))].filter(Boolean));
  requestAnimationFrame(() => {
    const at = out.querySelector(".qcedit, .qchere");
    if (at) out.scrollTop = Math.max(0, at.getBoundingClientRect().top - out.getBoundingClientRect().top + out.scrollTop - out.clientHeight / 2);
    const input = out.querySelector(".qcedit");
    if (input) { input.focus(); input.select(); }
  });
  return c;
}
