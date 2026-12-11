/* Review projects, Quick (#533): one active project at a time, its page in a
   box that scrolls for the context. First what done looks like (typed,
   Enter), then S Someday or A Active (#541). New projects from Clarify come first
   (#531). An answer marks the page reviewed, so it is not asked again this
   week, here or in All answers. */
function viewQuickProjects() {
  const fresh = JSON.parse(PREF.get("clarify.newproj", "") || "[]");
  const isNew = r => fresh.includes(r.path);
  const all = visibleProjects("1").filter(r => isNew(r) || (dateIn(inS(r, () => getPage(r.path)?.props.reviewed) || "") || "") < solWeek())
    .sort((a, b) => (isNew(b) - isNew(a)) || ((solIdle(b) ?? 1e6) - (solIdle(a) ?? 1e6)));
  const back = all.filter(r => QK.p.skip.has(r.space + "|" + r.path));
  const deck = all.filter(r => !back.includes(r)).concat(back);
  const c = el("div", {class: "wrap clquick pqquick qkview", data: {kind: "p"}},
    vhead("Weekly review", deck.length ? deck.length + (deck.length === 1 ? " project" : " projects") + " to review" : "Review projects",
      viewSeg("review")),
    el("div", {class: "qcbar"}, qkMode("projects.quick", "Review projects with")));
  if (!deck.length) {
    QK_VIEW.p = null;
    c.append(emptyCard(el("b", {}, "Every active project is reviewed this week."), qkLast("p") || ""));
    return c;
  }
  const r = deck[0], name = inS(r, () => pageTitle(r.path));
  const unNew = () => PREF.set("clarify.newproj", JSON.stringify(JSON.parse(PREF.get("clarify.newproj", "") || "[]").filter(p => p !== r.path)));
  const answer = code => {
    const from = r.path, was = fresh.includes(from);
    const u = qkPush("p", [[r.space, from]], name, code === "1" ? "Active" : "Someday/Maybe");
    holdRender(() => inS(r, () => {
      const page = getPage(from);
      page.props.reviewed = todayStamp();
      touch(from);
      if (code !== "1") setProjectStatus(from, code, {ask: false});
    }));
    const to = join(STATUS_DIRS[code], baseName(from) + ".md");
    // Undo moves it back first, then puts its page back as it was.
    u.first = () => inS(r, () => { if (to !== from && V.pages.has(to) && !V.pages.has(from)) setProjectStatus(to, "1", {ask: false}); });
    u.back = () => { if (was) PREF.set("clarify.newproj", JSON.stringify([...new Set(JSON.parse(PREF.get("clarify.newproj", "") || "[]").concat(from))])); };
    unNew();
    clearMemo();
    render();
  };
  const outcome = inS(r, () => outcomeOf(r.path));
  const asking = !outcome || QK.p.editing === r.path;
  QK_VIEW.p = {
    take: what => { if (!asking) answer(what === "t" ? "1" : "2"); },
    skip: () => { QK.p.skip.add(r.space + "|" + r.path); QK.p.editing = null; render(); },
    edit: () => { QK.p.editing = r.path; render(); },
  };
  const out = inS(r, () => qcOutline(r.path, null, name));
  out.classList.add("qcall");
  if (isNew(r)) out.querySelector("h3").append(" ", el("span", {class: "pqnew"}, "New from Clarify"));
  const parts = [out];
  if (asking) {
    const input = el("input", {class: "pqfield", value: outcome || "", "aria-label": "What does done look like?"});
    // Start from the project name when the box is empty (#565).
    const useChip = el("button", {type: "button", class: "pquse"}, "Use project name ", el("kbd", {}, "Tab"));
    const syncChip = () => { useChip.hidden = input.value.length > 0; };
    const fillFromName = () => {
      input.value = name;
      syncChip();
      input.focus();
      input.setSelectionRange(name.length, name.length);
    };
    syncChip();
    useChip.onclick = fillFromName;
    input.addEventListener("input", syncChip);
    input.addEventListener("keydown", e => {
      if (e.key === "Tab" && !input.value && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault(); e.stopPropagation(); fillFromName(); return;
      }
      if (e.key === "Escape" && outcome) { e.preventDefault(); e.stopPropagation(); QK.p.editing = null; render(); return; }
      if (e.key !== "Enter") return;
      e.preventDefault(); e.stopPropagation();
      const text = trim(input.value);
      if (!text) { input.focus(); return; }
      if (text !== outcome) {
        qkPush("p", [[r.space, r.path]], name, "Done when: " + text);
        inS(r, () => setOutcome(r.path, text));
      }
      QK.p.editing = null;
      clearMemo();
      render();
    });
    parts.push(el("label", {class: "aqask pqask"}, el("b", {}, "What does done look like?"), input),
      el("div", {class: "pqbar"}, useChip, el("p", {class: "pqthen"}, "Enter, then: Someday or Active")));
    requestAnimationFrame(() => input.focus());
  } else {
    parts.push(el("p", {class: "aqask"}, "Done when: ", el("b", {translate: "no"}, outcome), " ",
      el("button", {class: "textbtn", title: "E", onclick: () => QK_VIEW.p.edit()}, "Change")),
      el("div", {class: "qcdock"},
        qkBig(QK_KEYS.p[1], "Someday", "not now", () => answer("2")),
        qkBig(QK_KEYS.p[0], "Active", "on this week", () => answer("1"), true)));
  }
  parts.push(qkLast("p"), el("p", {class: "qcmore"},
    el("button", {class: "textbtn", title: "Space", onclick: () => QK_VIEW.p.skip()}, "Skip this project ›"), " · ",
    el("button", {class: "textbtn", onclick: () => inS(r, () => openPage(r.path))}, "Open the page")));
  c.append(...parts.filter(Boolean));
  return c;
}
