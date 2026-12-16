/* ============================================================
   WAITING FOR -- only what others owe you (#501)
   ============================================================ */
function viewWaiting() {
  if (state.waitFollow) return viewWaitDeck();
  const sub = subNow();
  if (sub !== "board" && state.waitWho) return viewWaitingTalk(state.waitWho);

  // One task per row, read top down at reading width (#372, #499, #501).
  const c = el("div", {class: "wrap" + (sub === "board" ? " wide" : " tlist")});
  const all = waitingRows();
  const lates = all.filter(isWaitLate);
  const nameOf = waitName;
  const shownName = n => n === WAIT_NOBODY ? "Unassigned" : n;

  /* #501 Filter: Late · All. Custom stages (if any) fold into Filter ▾ so the
     top bar stays calm. */
  const stageOf = a => (a.block && stageLabel(a.block)) || "";
  const stages = [...new Set(all.map(stageOf).filter(Boolean))].sort((x, y) => x.localeCompare(y));
  const stageSel = stages.length ? fselect("Stage", PREF.get("waiting.stage", ""),
    [["", "All stages"], ...stages.map(s => [s, s])],
    v => { PREF.set("waiting.stage", v); render(); }) : null;
  const stageVal = stages.length ? PREF.get("waiting.stage", "") : "";

  const shows = [["late", "Late", isWaitLate], ["", "All", () => true]];
  let show = PREF.get("waiting.show", "");
  if (show !== "late") show = "";
  const shown = shows.find(s => s[0] === show)[2];
  const seg = el("div", {class: "seg", role: "group", "aria-label": "Show"},
    ...shows.map(([k, label, keep]) => fchip(label, k === show, () => { PREF.set("waiting.show", k); render(); },
      all.filter(keep).length)));

  const types = typeFilter(all, "waiting.type");
  const est = estFilter(all, "waiting.est");
  const {sort, sel: sortSel, apply: sortRows, dot: sortDot} = taskSort("waiting", "age");
  const rows = sortRows(all.filter(shown)
    .filter(a => !stageVal || stageOf(a) === stageVal)
    .filter(types.keep).filter(est.keep));

  /* #501 Paste a reply, Import a reply and Export wait under ⋯. Follow up sits
     in the heading only while any waiting item is late (P4). */
  const followBtn = lates.length ? el("button", {type: "button", class: "btn sm wfollowbtn",
    title: "Step through late items one at a time",
    onclick: () => { WAIT_DECK.idx = 0; go("waiting", {sub: "list", waitFollow: true, waitWho: null}); }},
    "Follow up \u00b7 " + lates.length) : null;
  const moreActs = [
    ["Paste a reply", () => importUpdatePasted()],
    ["Import a reply", () => importUpdateFromFile()],
    null,
    ["Export\u2026", () => showWaitingFeedback(() => exportTasksCsv(rows, "waiting-for"))],
  ];
  c.append(vhead("Waiting for", all.length ? null : "What others owe you",
    followBtn,
    sub !== "board" ? waitAddRow() : null,
    viewSeg("waiting", moreActs)));

  const due = stakeholdersDue();
  if (due.length) c.append(stakeDueCard(due));

  /* #501 One-time hint explaining that your own to-dos to ask someone moved
     to Next under @agenda (shown only when you have some, P4 / P24). */
  const agendaHint = PREF.get("waiting.agendaHint", "") !== "1" && mentionRows().some(a => a.state !== "WAIT")
    ? el("div", {class: "whint", role: "note"},
        el("span", {},
          "Your own to-dos to ask someone now live in Next, under ",
          el("button", {type: "button", class: "whint-link",
            onclick: () => go("next", {sub: "list", ctxFilter: nextActions().some(a => a.context === "agenda") ? "agenda" : null})}, "@agenda"),
          " \u2014 or pick them in Talking to during a call."),
        el("button", {type: "button", class: "whint-x", "aria-label": "Dismiss",
          onclick: () => { PREF.set("waiting.agendaHint", "1"); render(); }}, "\u2715"))
    : null;

  const groupBy = list => {
    const by = new Map();
    for (const a of list) {
      const k = slugPerson(nameOf(a));
      if (!by.has(k)) by.set(k, {name: nameOf(a), items: []});
      by.get(k).items.push(a);
    }
    for (const g of by.values()) {
      if (sort === "age") {
        g.items.sort((x, y) => (isWaitLate(y) - isWaitLate(x)) || ((waitAgeDays(y) ?? -1) - (waitAgeDays(x) ?? -1)));
      }
      g.hasLate = g.items.some(isWaitLate);
      g.maxAge = g.items.reduce((m, a) => Math.max(m, waitAgeDays(a) ?? -1), -1);
    }
    return by;
  };
  const sortGroups = gs => gs.sort((x, y) => (y.hasLate - x.hasLate) || (y.maxAge - x.maxAge) || shownName(x.name).localeCompare(shownName(y.name)));
  const by = groupBy(rows);

  /* #501 One button per person, and only when something of theirs is late. */
  const askBtn = g => {
    if (!g.hasLate || g.name === WAIT_NOBODY) return null;
    const first = firstNameOf(g.name);
    const member = isMember(g.name);
    return el("button", {type: "button", class: "textbtn wask",
      title: member ? "Open " + first + "\u2019s page" : "Ask " + g.name + " for an update",
      onclick: e => { e.stopPropagation(); member ? openPersonPage(g.name) : openAskForUpdate(g.name); }},
      "Ask " + first + " for an update");
  };

  const chips = [seg, stageSel, types.sel, est.sel, sortSel, sortDot];

  if (sub === "board") {
    const byTag = PREF.get("waiting.boardBy", "person") === "tag";
    if (agendaHint) c.append(agendaHint);
    c.append(fbar(seg, boardBySelect("waiting.boardBy", [["person", "By person"], ["tag", "By tag"]]), ...chips.slice(1)));
    BOARD_ITEMS = new Map();
    const wby = byTag ? "waiting.tag" : "waiting.person";
    const putAway = hiddenCols(wby);
    if (byTag) {
      const shelf = hiddenColsBar(wby, k => k ? "#" + k : "No tag");
      if (shelf) c.append(shelf);
      c.append(el("div", {class: "boardwrap boardscroll", data: {keepScroll: "waitboard"}},
        tagBoard(rows, "wait", {by: wby, hidden: putAway, hideBtn: k => colHideBtn(wby, k)})));
      c.append(el("p", {class: "hint"}, "Drag a card to another column to tag it that instead."));
      return c;
    }
    const sortedGroups = sortGroups(Array.from(by.values()));
    const names = sortedGroups.map(g => g.name);
    const board = el("div", {class: "board ctxboard"});
    const nameOfSlug = new Map(names.map(n => [slugPerson(n), n]));
    const shelf = hiddenColsBar(wby, k => shownName(nameOfSlug.get(k) || k));
    if (shelf) c.append(shelf);
    for (const name of orderedCols(wby, names.map(slugPerson)).map(k => nameOfSlug.get(k))) {
      if (putAway.has(slugPerson(name))) continue;
      const g = by.get(slugPerson(name)) || {name, items: [], hasLate: false, maxAge: -1};
      const col = boardColumn(
        el("div", {class: "bcol-head"}, name === WAIT_NOBODY ? null : avatarNode(name, 22),
          el("span", {title: shownName(name), style: "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"}, shownName(name)),
          el("span", {class: "n"}, String(g.items.length)), colHideBtn(wby, slugPerson(name))),
        (kind, x) => kind === "task" && !x.action.mention && name !== WAIT_NOBODY && !samePerson(nameOf(x.action), name),
        x => {
          const a = x.action, prev = a.assignee;
          inSpace(a.space, () => assignBlock(a.path, a.block, name));
          return () => inSpace(a.space, () => assignBlock(a.path, a.block, prev || ""));
        });
      colDraggable(col, wby, slugPerson(name));
      const oldSub = g.maxAge > 0 ? "oldest " + waitDaysText(g.maxAge) : "";
      const btn = askBtn(g);
      if (oldSub || btn) col.append(el("div", {class: "bcol-sub"}, oldSub ? el("span", {}, oldSub) : null, btn));
      col.append(fillBoardColumn(el("div", {class: "bcol-body", data: {keepScroll: "wait:" + slugPerson(name)}}),
        g.items, "wait:" + slugPerson(name), a => boardCard(a, {waiting: true})));
      board.append(col);
    }
    if (!names.length) {
      c.append(taskCard([], all.length ? "Nothing late \u2014 everyone is on track." : "Nobody owes you anything."));
      return c;
    }
    if (!board.children.length) {
      c.append(taskCard([], "Every column is hidden. Click one above to show it again."));
      return c;
    }
    c.append(el("div", {class: "boardwrap boardscroll", data: {keepScroll: "waitboard"}}, board));
    c.append(el("p", {class: "hint"}, "Drag a card to another person to hand it to them instead."));
    return c;
  }

  /* Grouped by who owes it, who owes you longest first (#501). */
  const putAway = hiddenCols("waiting.person");
  const allGroups = Array.from(by.values()).concat(Array.from(putAway).filter(k => !by.has(k))
    .map(k => ({name: (peopleRows().find(p => slugPerson(p.name) === k) || {name: k}).name, items: [], hasLate: false, maxAge: -1})));
  const peopleChips = !putAway.size ? null : shownChips("waiting.person", "People shown",
    sortGroups(allGroups.slice()).map(g => slugPerson(g.name)),
    k => shownName((allGroups.find(g => slugPerson(g.name) === k) || {name: k}).name),
    k => (by.get(k) || {items: []}).items.length);
  const listed = rows.filter(a => !putAway.has(slugPerson(nameOf(a))));

  const f2 = textFilter("waiting", "Search tasks, people or projects", listed, a => taskHay(a) + " " + nameOf(a), (hits, q) => {
    if (!hits.length) return taskCard([], noMatch(q,
      show === "late" && all.length ? "Nothing late \u2014 everyone is on track."
        : all.length ? "Nobody owes you anything that matches." : "Nobody owes you anything."));
    const groups = sortGroups(Array.from(groupBy(hits).values()));
    const host = el("div", {class: "card wonecard"});
    let drawn = 0;
    const drawTo = limit => {
      let count = 0;
      while (drawn < groups.length && (count < limit || !count)) {
        const g = groups[drawn++];
        count += g.items.length;
        host.insertBefore(el("div", {class: "group jgroup wgroup wgin"},
          el("button", {type: "button", class: "wname", title: "Talking to " + shownName(g.name),
            onclick: () => go("waiting", {sub: "list", waitWho: slugPerson(g.name), waitFollow: false})},
            g.name === WAIT_NOBODY ? null : Object.assign(avatarNode(g.name, 22), {ariaHidden: "true"}),
            el("span", {class: "wname-txt"}, shownName(g.name))),
          el("span", {class: "n"}, String(g.items.length)),
          askBtn(g)), more);
        for (const a of g.items) host.insertBefore(taskRow(a, {waiting: g.name}), more);
      }
      const left = groups.length - drawn;
      if (!left) { more.remove(); return; }
      more.set("Show more \u00b7 " + left + (left === 1 ? " more person" : " more people"), "Show everyone");
    };
    const more = moreRow(() => drawTo(CFG.rowsPerPage), () => drawTo(Infinity));
    host.append(more);
    drawTo(CFG.rowsPerPage);
    return host;
  });
  f2.input.classList.add("wsearch");

  const on = (stageVal ? 1 : 0) + (types.cur ? 1 : 0) + (est.cur ? 1 : 0) + (trim(LIST_Q.get("waiting") || "") ? 1 : 0);
  const fold = el("div", {class: "nfold wfold" + (WAIT_FILTERS_OPEN ? " open" : "")}, fbar(f2.input, ...chips.slice(1)));
  const fbtn = el("button", {class: "textbtn nfiltbtn" + (on ? " on" : ""), "aria-expanded": String(WAIT_FILTERS_OPEN),
    title: on ? on + " filters on" : "Search, filter and sort",
    onclick: () => { WAIT_FILTERS_OPEN = !WAIT_FILTERS_OPEN; render(); }},
    "Filter" + (on ? " \u00b7 " + on : "") + (WAIT_FILTERS_OPEN ? " \u25B4" : " \u25BE"));
  const vsw = c.querySelector(".vhead-r .vswitch");
  if (vsw) vsw.before(fbtn); else c.querySelector(".vhead-r").prepend(fbtn);

  const bar = fbar(seg, waitTalkPicker("Talking to\u2026 \u25BE"));
  bar.classList.add("wfbar");
  c.append(...[agendaHint, bar, fold, peopleChips, f2.host].filter(Boolean));
  return c;
}
