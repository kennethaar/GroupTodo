/* The calendar, Quick (#534): two weeks back and four ahead, one at a time,
   with the six weeks in a strip on top. Back: each meeting of the last 14
   days, anything left to do? Ahead: each of this week and the three after,
   anything to prepare? Nothing, or a to do typed in. Notes are not shown:
   Clarify had them. An answer is kept, so it is not asked again: reviewed::
   on the meeting, and the review week on the week. */
function viewQuickCalendar() {
  const today = todayISO(), now = weekOf(today);
  const strip = [-2, -1, 0, 1, 2, 3].map(n => shiftWeek(now, n));
  const reviewWeek = solWeek();
  const backDays = Array.from({length: 14}, (_, i) => shiftISO(today, i - 14));
  const meets = acrossSpaces(() => weekMeetingsHere(backDays))
    .filter(m => (dateIn(blockProp(m.block, "reviewed") || "") || "") < reviewWeek)
    .sort((a, b) => a.day.localeCompare(b.day) || (a.time || "").localeCompare(b.time || ""))
    .map(m => ({kind: "back", key: "m|" + (m.space || V.space) + "|" + m.block.id, space: m.space || V.space, week: weekOf(m.day), ...m}));
  const weeks = strip.slice(2).filter(w => PREF.get("cal.prep." + w, "") < reviewWeek)
    .map(w => ({kind: "ahead", key: "w|" + w, week: w, space: V.space}));
  const all = meets.concat(weeks);
  const back = all.filter(it => QK.c.skip.has(it.key));
  const deck = all.filter(it => !back.includes(it)).concat(back);
  const it = deck[0];
  const c = el("div", {class: "wrap clquick cqquick qkview", data: {kind: "c"}},
    vhead("Weekly review", !it ? "Calendar" : it.kind === "back"
      ? "Back · " + meets.length + (meets.length === 1 ? " meeting" : " meetings") + " to look over"
      : "Ahead · " + weeks.length + (weeks.length === 1 ? " week" : " weeks") + " to look at", viewSeg("review")),
    el("div", {class: "qcbar"}, qkMode("calendar.quick", "Look at the calendar with", on => { if (!on) goReviewSection("weeks"); })),
    el("div", {class: "cqstrip", "aria-label": "Two weeks back, four ahead"}, ...strip.map((w, i) =>
      el("div", {class: (it && it.week === w ? "on" : i < 2 || (it && it.kind === "ahead" && w < it.week) ? "past" : ""),
        "aria-current": it && it.week === w ? "step" : null}, "W" + weekNo(w)))));
  if (!it) {
    QK_VIEW.c = null;
    c.append(emptyCard(el("b", {}, "The calendar is looked over: two weeks back, four ahead."), qkLast("c") || ""));
    return c;
  }
  const typing = QK.c.typing === it.key;
  const said = it.kind === "back" ? it.title : "Week " + weekNo(it.week);
  const done = label => {
    QK.c.typing = null;
    clearMemo();
    render();
    return label;
  };
  const nothing = () => {
    qkPush("c", it.kind === "back" ? [[it.space, it.path]] : [], said, "Nothing");
    mark();
    done();
  };
  const mark = () => {
    if (it.kind === "back") inSpace(it.space, () => { setBlockProp(it.block, "reviewed", todayStamp()); touch(it.path); });
    else {
      const was = PREF.get("cal.prep." + it.week, "");
      PREF.set("cal.prep." + it.week, reviewWeek);
      QK.c.undos[QK.c.undos.length - 1].back = () => PREF.set("cal.prep." + it.week, was);
    }
  };
  const addTodo = text => {
    const page = it.kind === "back" ? it.path : inSpace(it.space, () => ensureWeek(it.week));
    const had = inSpace(it.space, () => V.pages.has(page));
    const u = qkPush("c", had ? [[it.space, page]] : [], said, text);
    if (!had) u.made = [[it.space, page]];
    inSpace(it.space, () => {
      const b = stampAuthor(newBlock({state: "TODO", title: text}));
      if (it.kind === "back") (it.block.children || (it.block.children = [])).push(b), it.block.collapsed = false;
      else getPage(page).blocks.push(b);
      createLinkedPages(text);
      touch(page);
    });
    mark();
    done();
  };
  QK_VIEW.c = {
    take: what => { if (what === "n") nothing(); else { QK.c.typing = it.key; render(); } },
    skip: () => { QK.c.skip.add(it.key); QK.c.typing = null; render(); },
  };
  // The meeting in its day, without the notes under it; or the week's meetings.
  let out;
  if (it.kind === "back") {
    const day = meets.filter(m => m.day === it.day);
    out = el("div", {class: "qcout", role: "region", "aria-label": "The day's meetings"},
      el("h3", {class: "qcday"}, dayLong(it.day) + " · W" + weekNo(it.week)),
      el("ul", {}, ...day.map(m => el("li", {class: m === it ? "on" : ""},
        m === it ? el("span", {class: "qcwrap"}, el("span", {class: "qcline qchere", translate: "no"}, (m.time ? m.time + " " : "") + m.title))
          : el("span", {class: "qcline", translate: "no"}, (m.time ? m.time + " " : "") + m.title)))));
  } else {
    const days = weekDays(it.week).filter(d => d >= today);
    const wk = acrossSpaces(() => weekMeetingsHere(days)).sort((a, b) => a.day.localeCompare(b.day) || (a.time || "").localeCompare(b.time || ""));
    out = el("div", {class: "qcout qcall", role: "region", "aria-label": "The week's meetings"},
      el("h3", {class: "qcday"}, weekRange(it.week, false) + " · W" + weekNo(it.week)),
      wk.length ? el("ul", {}, ...wk.map(m => el("li", {}, el("span", {class: "qcline", translate: "no"},
        capitalise(parseISO(m.day).toLocaleDateString(appLocale(), {weekday: "short"})) + " " + (m.time ? m.time + " " : "") + m.title))))
        : el("p", {class: "pqthen"}, "No meetings on the calendar."));
  }
  const parts = [out, el("p", {class: "aqask cqask"}, el("b", {},
    it.kind === "back" ? "Anything left to do from it?" : "Anything to prepare for this week?"))];
  if (typing) {
    const input = el("input", {class: "pqfield cqfield", "aria-label": "The to do"});
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); QK.c.typing = null; render(); return; }
      if (e.key !== "Enter") return;
      e.preventDefault(); e.stopPropagation();
      const text = trim(input.value);
      if (text) addTodo(text);
    });
    parts.push(input, el("p", {class: "pqthen"}, "Enter adds it as a to do. Esc goes back."));
    requestAnimationFrame(() => input.focus());
  } else {
    if (it.kind === "ahead") parts.push(reviewBirthdays(it.week));
    parts.push(el("div", {class: "qcdock"},
      qkBig(QK_KEYS.c[1], "Nothing", it.kind === "back" ? "next meeting" : "next week", () => QK_VIEW.c.take("n")),
      qkBig(QK_KEYS.c[0], "A to do", "type it, Enter", () => QK_VIEW.c.take("t"), true)));
  }
  parts.push(qkLast("c"), el("p", {class: "qcmore"},
    el("button", {class: "textbtn", title: "Space", onclick: () => QK_VIEW.c.skip()}, it.kind === "back" ? "Skip this meeting ›" : "Skip this week ›"),
    it.kind === "back" ? " · " : null,
    it.kind === "back" ? el("button", {class: "textbtn", onclick: () => openBlockAt(it.space, it.path, it.block)}, "Open the day page") : null));
  c.append(...parts.filter(Boolean));
  return c;
}
