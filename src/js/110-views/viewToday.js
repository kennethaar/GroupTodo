function viewToday() {
  if (state.sub === "week") return viewJournalWeek();
  const today = todayISO();
  const me = whoAmI();
  const who = state.todayWho && !samePerson(state.todayWho, me) && !isMe(state.todayWho) ? state.todayWho : "";
  const nm = who ? firstNameOf(who) + "'s" : "Your";
  const acts = who ? openActionsOf(who) : myOpen();
  /* Late first, then today's, then what started on an earlier day and is not
     due yet: on the list until it is done or moved, and never late (#569).
     On your own Today (#495), late tasks live in Needs you instead of being
     duplicated inside Today's Tasks card. */
  const missed = a => { const d = lateDay(a.block); return d && d <= today ? d : null; };
  const startedBefore = a => a.due < today && !missed(a);
  const keyOf = a => (startedBefore(a) ? "1" : "0") + (missed(a) || a.due);
  const now = acts.filter(dayCome).sort((x, y) => keyOf(x).localeCompare(keyOf(y)));
  const todayActs = who ? now : now.filter(a => !isLate(a.block));
  const week = acts.filter(a => a.due && !dayCome(a) && a.due > today && a.due <= shiftISO(today, 7))
    .sort((x, y) => x.due.localeCompare(y.due));
  const spaces = who ? [Spaces.active] : visibleSpaces().filter(n => LOADED.has(n));
  /* The journals can show another day; what is due stays about today. */
  const day = state.todayDay && state.todayDay !== today ? state.todayDay : today;
  const dayName = iso => capitalise(parseISO(iso).toLocaleDateString(appLocale(), {weekday: "long"}));
  const jTitle = sp => nm + " " + sp + " journal";
  const TODAY_TRAIL = {root: "Journal", rootGo: ["today", {jz: null}]};
  const dayPath = sp => inSpace(sp, () => {
    const path = who ? journalPath(day, who) : day === today ? ensureJournal(day) : journalPath(day);
    // The routines that fall today come onto it as it is first shown (#105).
    if (!who && day === today) pourTodaysRoutines(path);
    return getPage(path) ? path : null;
  });

  const daySpaces = who ? [] : spaces.filter(sp => dayPath(sp));
  let trackers = 0;
  const trkIn = new Map();
  for (const sp of daySpaces) inSpace(sp, () => {
    const path = dayPath(sp), page = getPage(path);
    if (hoistDayTrackers(page)) touch(path);
    const n = Object.keys(page.props || {}).filter(k => parseTracker(k + "::") || isDayValueKey(k)).length;
    trkIn.set(sp, n); trackers += n;
  });
  const trkHome = daySpaces.find(sp => trkIn.get(sp)) || (daySpaces.includes(Spaces.active) ? Spaces.active : daySpaces[0]);
  const factSpaces = daySpaces.filter(sp => trkIn.get(sp) || sp === trkHome);
  const trkNode = (sp, path, body) => {
    const node = el("div", {class: "space-journal", data: {space: sp, path}}, ...body);
    const activate = () => {
      activateJournalSpace(sp);
      if (!SPACE_CONTEXT || SPACE_CONTEXT.space !== sp) SPACE_CONTEXT = {space: sp, path};
    };
    node.addEventListener("pointerdown", activate, true);
    node.addEventListener("focusin", activate, true);
    return node;
  };

  const byArea = !who && spaces.length > 1;
  const areaCols = cell => journalWidths(el("div", {class: "jgrid"}, ...spaces.map(sp => el("section", {class: "jcard trkcol"},
    el("header", {class: "jhead"}, spaceBadge(sp)), cell(sp)))), spaces);
  const JROW = {journal: true}, DUEROW = {journal: true, todayImplied: true};
  // The Journal is for capture: it never groups by context (#315). Next does.
  const inArea = (list, sp) => byArea ? list.filter(a => a.space === sp) : list;
  const tasksBy = (acts, empty, rowOpts = JROW) => byArea
    ? areaCols(sp => taskCard(inArea(acts, sp), empty, rowOpts)) : taskCard(acts, empty, rowOpts);

  const hideDone = !who && doneHidden(journalPath(day), "page");
  const closedAll = daySpaces.reduce((n, sp) => n + inSpace(sp, () => closedLineCount(getPage(dayPath(sp)).blocks)), 0);
  const doneNow = who ? [] : doneToday().filter(a => a.due && a.due <= today);
  const want = PREF.get("today.tab", "");
  const trkOn = trackers > 0 || want === "facts";

  const makeAddRow = () => addTaskRow({
    placeholder: "Add a task",
    hideWhere: day === today,
    label: day !== today ? "Today" : undefined,
  });

  const dueCard = (open, done, withAdd) => {
    const card = el("div", {class: "card"});
    if (withAdd) card.append(makeAddRow());
    if (!open.length) {
      if (!done.length || hideDone) card.append(el("div", {class: "today-empty"}, "Nothing else due today."));
    } else {
      const from = open.findIndex(startedBefore);
      open.forEach((a, i) => {
        if (i === from) card.append(el("h3", {class: "startedhead"}, "Started earlier"));
        card.append(taskRow(a, DUEROW));
      });
    }
    if (done.length && !hideDone) {
      const shown = PREF.get("today.done", "") === "1";
      card.append(el("button", {class: "donetoday", type: "button", "aria-expanded": String(shown),
        onclick: () => { PREF.set("today.done", shown ? "" : "1"); render(); }},
        el("span", {class: "pbar"}, el("i", {style: "width:" + Math.round(100 * done.length / (open.length + done.length)) + "%"})),
        svgIcon(shown ? ICON_CARET : ICON_CHEVRON_RIGHT), " " + done.length + " done today"));
      if (shown) card.append(...done.map(a => taskRow(a, DUEROW)));
    }
    return card;
  };

  const journalCols = spaces.map(sp => {
    const lines = inSpace(sp, () => {
      const pg = getPage(who ? journalPath(day, who) : journalPath(day));
      return pg ? flattenBlocks(pg.blocks).filter(b => trim(b.title)).length : 0;
    });
    const path = who ? null : dayPath(sp);
    return {
      id: "j:" + sp, title: jTitle(sp), space: sp,
      folded: lines + (lines === 1 ? " line" : " lines"),
      label: who ? firstNameOf(who) + "'s journal" : "Journal",
      edit: path ? () => editAllText({space: sp, path, id: null}) : null,
      body: () => journalColumn(sp, day, who, Object.assign({
        title: jTitle(sp), parentGo: ["today", {jz: "j:" + sp}],
        newText: "New line", hideDone: !!path && hideDone,
      }, TODAY_TRAIL)),
    };
  });

  /* Focus on one section: the trail back to Today is all that stays above it. */
  const z = state.jz && journalCols.find(s => s.id === state.jz);
  if (z) {
    const hideSwitch = () => who || !(closedAll || hideDone) ? null : switchBtn("Hide done", hideDone,
      () => setDoneHidden(journalPath(day), "page", !hideDone), closedAll || null);
    return el("div", {class: "wrap"},
      el("div", {class: "crumbz"},
        el("button", {class: "textbtn", onclick: () => go("today", {jz: null})}, "⤶ Journal"),
        el("span", {}, "›"), z.space ? spaceBadge(z.space) : null, el("b", {}, z.title),
        z.space && !who ? el("span", {style: "margin-left:auto"}, hideSwitch()) : null),
      z.body());
  }

  const c = el("div", {class: "wrap jview" + (spaces.length > 1 ? " jwide" : "")});
  const writers = new Set(acrossSpaces(() => allJournals().map(journalOwnerOf)).filter(Boolean));
  const people = acrossNames(() => members().map(m => m.name))
    .filter(n => !samePerson(n, me) && !isMe(n) && (writers.has(slugPerson(n)) || samePerson(n, who)));
  const toDay = iso => go("today", {sub: null, todayWeek: null, todayDay: iso && iso !== today ? iso : null});
  const picker = el("input", {type: "date", value: day, "aria-label": "Go to a day",
    title: "Go to a day", onchange: e => { if (parseISO(e.target.value)) toDay(e.target.value); },
    onclick: e => {
      try { e.currentTarget.showPicker(); } catch (_) {}
      e.currentTarget.closest(".daybox")?.classList.add("picking");
    },
    onkeydown: e => { if (e.key === "Escape") e.currentTarget.closest(".daybox")?.classList.remove("picking"); }});

  const rel = ["Yesterday", "Tomorrow"].includes(humanDate(day)) ? humanDate(day) : "";
  const pd = parseISO(day);
  const dayWords = el("span", {class: "daylabel", "aria-hidden": "true"},
    dateFormat(pd.getFullYear() === new Date().getFullYear()).format(pd),
    rel ? el("span", {class: "rel"}, " · " + rel) : null);
  const longDay = capitalise(pd.toLocaleDateString(appLocale(), {weekday: "long", month: "short", day: "numeric",
    year: pd.getFullYear() === new Date().getFullYear() ? undefined : "numeric"}));

  /* #495 Clean View ▾ menu: Today display toggles, Calendar settings, Open week view. */
  const closeMenu = e => e.currentTarget.closest("details")?.removeAttribute("open");
  const hideMenuBtn = !who && (closedAll || hideDone) ? (() => {
    const b = switchBtn("Hide done", hideDone, () => setDoneHidden(journalPath(day), "page", !hideDone), closedAll || null);
    b.classList.add("textbtn");
    return b;
  })() : null;
  const viewItems = [
    hideMenuBtn,
    !who ? el("button", {type: "button", class: "textbtn",
      onclick: () => { PREF.set("today.tab", trkOn && !trackers ? "" : "facts"); render(); }},
      trkOn && !trackers ? "Hide trackers" : "Track this day") : null,
    !who ? el("button", {type: "button", class: "textbtn",
      onclick: () => openCalendars()}, "Calendar settings") : null,
    !who ? el("div", {class: "vmsep"}) : null,
    !who ? el("button", {type: "button", class: "textbtn",
      onclick: () => go("today", {sub: "week", todayDay: null,
        todayWeek: weekOf(day) === weekOf(today) ? null : weekOf(day)})}, "Open week view") : null,
    !who && daySpaces.length ? el("button", {type: "button", class: "textbtn presentbtn",
      onclick: () => { const sp = daySpaces.includes(V.space) ? V.space : daySpaces[0]; inSpace(sp, () => presentStart(dayPath(sp), {win: true})); }}, "Present") : null,
    people.length ? fselect("Whose day page", who, [["", "Your page"], ...people.map(n => [n, firstNameOf(n) + "'s page"])],
      v => go("today", {todayWho: v || null})) : null,
  ].filter(Boolean);
  viewItems.forEach(b => b.tagName === "BUTTON" && b.addEventListener("click", closeMenu));
  const viewMenu = el("details", {class: "viewmenu",
    onkeydown: e => { if (e.key === "Escape" && e.currentTarget.open) { e.currentTarget.removeAttribute("open"); e.currentTarget.querySelector("summary").focus(); } },
    onfocusout: e => { if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) e.currentTarget.removeAttribute("open"); }},
    el("summary", {class: "textbtn"}, "View", svgIcon(ICON_CARET)),
    el("div", {class: "vmenu"}, ...viewItems));

  const head = vhead([el("span", {class: "tlong"}, longDay), el("span", {class: "tshort"}, day === today ? "Today" : "Journal")], null,
    el("div", {class: "dayhold"},
      el("div", {class: "daynav daybox", onfocusout: e => {
        if (!e.relatedTarget?.classList?.contains("dayimport")) e.currentTarget.classList.remove("picking");
      }},
        el("button", {class: "dayarrow", title: "The day before", "aria-label": "The day before",
          onclick: () => toDay(shiftISO(day, -1))}, svgIcon(ICON_CHEVRON_LEFT)),
        el("label", {class: "daypick"}, dayWords, el("span", {class: "dayico", "aria-hidden": "true"}, svgIcon(ICON_DATE)), picker),
        el("button", {class: "dayarrow", title: "The day after", "aria-label": "The day after",
          onclick: () => toDay(shiftISO(day, 1))}, svgIcon(ICON_CHEVRON_RIGHT)),
        who ? null : el("button", {class: "dayarrow dayimport", title: "Your calendars, meeting reminders and how to add one",
          onclick: () => openCalendars()}, svgIcon(ICON_DATE), " Calendar settings")),
      day !== today ? el("button", {class: "textbtn backtoday", onclick: () => toDay(null)}, "Back to today") : null),
    viewMenu);
  head.classList.add("todayhead");
  head.querySelector("h1").after(head.querySelector(".dayhold"));
  if (!who) head.querySelector(".vhead-r").append(wideOnly(focusButton("day")));
  if (day !== today) {
    head.classList.add("offday");
    head.querySelector("h1").after(el("span", {class: "sub"}, el("span", {class: "when"}, day < today ? "In the past" : "Ahead")));
  }
  c.append(head);

  /* 1. Needs you band (#495, A2): exceptions first, gone on a calm day. */
  let band = null, cue = null;
  if (!who) {
    maybeSyncCalendars();
    band = needsYouBand(needsYou());
    if (band) c.append(band);
    cue = todayNextCue();
    if (cue) c.append(cue);
  }

  /* 2. Today's Tasks: + Add a task on top, due today + Started earlier, done fold. */
  const taskSec = el("section", {class: "today-tasks", "aria-label": "Tasks"},
    el("div", {class: "sec-h" + (!band && !cue ? " first" : "")},
      el("h2", {}, "Tasks"),
      todayActs.length ? el("span", {class: "sub"}, todayActs.length + " open") : null));
  if (byArea) {
    if (!who) taskSec.append(makeAddRow());
    taskSec.append(areaCols(sp => dueCard(inArea(todayActs, sp), inArea(doneNow, sp), false)));
  } else {
    taskSec.append(dueCard(todayActs, doneNow, !who));
  }
  c.append(taskSec);

  /* 3. Notes: the day's own journal lines, kept in capture order (P14). */
  c.append(el("div", {class: "sec-h today-notes-h"}, el("h2", {}, "Notes")));
  const solo = journalCols.length === 1 && !who;
  const focusBadge = s => {
    const b = spaceBadge(s.space);
    if (!b || !solo) return b;
    const focus = () => go("today", {jz: s.id});
    b.tabIndex = 0;
    b.setAttribute("role", "button");
    b.title = "Focus on " + s.title;
    b.addEventListener("click", focus);
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); focus(); } });
    return b;
  };
  c.append(journalWidths(el("div", {class: "jgrid"}, ...journalCols.map(s => el("section", {
    class: "jcard" + (solo ? " solo" : "") + (s.space === FOCUS_COL.space ? " focuscol" : ""),
    "data-space": s.space,
  },
    el("header", {class: "jhead"}, focusBadge(s),
      el("button", {class: "jtitle", title: "Focus on " + s.title, onclick: () => go("today", {jz: s.id})}, s.label),
      el("div", {style: "flex:1"}),
      s.edit ? el("button", {class: "jedit upkeep", title: "The whole day page as text",
        "aria-label": "Edit as Markdown", onclick: s.edit}, svgIcon(ICON_PENCIL)) : null,
      s.edit ? el("button", {class: "jedit upkeep", title: "Pin this day page to the right: it stays open while you move about",
        "aria-label": "Pin to the right", onclick: () => pinToSide(s.space, dayPath(s.space))}, svgIcon(ICON_PIN)) : null),
    s.body(),
    who ? null : inSpace(s.space, () => dayProjectsSection(journalPath(day))),
    who ? null : inSpace(s.space, () => backlinksSection(journalPath(day)))))), journalCols.map(s => s.space)));

  /* 4. Quiet bottom folds: Coming up (next 7 days), Trackers (when used), active @context. */
  const folds = el("div", {class: "today-folds"});
  if (week.length) {
    folds.append(el("button", {
      type: "button", class: "fold-row today-coming",
      "aria-expanded": String(TODAY_UI.comingOpen),
      onclick: () => { TODAY_UI.comingOpen = !TODAY_UI.comingOpen; render(); },
    },
      el("span", {}, el("b", {}, "Coming up"), " · " + week.length + " in the next 7 days"),
      el("span", {class: "ny-verb"}, TODAY_UI.comingOpen ? "Hide ▴" : "Show ▾")));
    if (TODAY_UI.comingOpen) {
      folds.append(el("div", {class: "today-coming-list"}, tasksBy(week, "Nothing in the next seven days.")));
    }
  }
  if (trkOn) {
    const trkBody = byArea
      ? el("div", {}, areaCols(sp => inSpace(sp, () => {
          const path = dayPath(sp);
          if (!path) return trkNode(sp, null, [emptyCard("Nothing tracked on " + dayName(day) + " yet. ",
            el("button", {class: "textbtn", onclick: () => { inSpace(sp, () => ensureJournal(day)); render(); }}, "Track this day"))]);
          return trkNode(sp, path, [dayTrackersBlock(path, {move: sp})]);
        })), sheetsToday(day))
      : !who && !factSpaces.length
        ? emptyCard("Nothing tracked on " + dayName(day) + " yet. ",
            el("button", {class: "textbtn", onclick: () => { inSpace(Spaces.active, () => ensureJournal(day)); render(); }}, "Track this day"))
        : el("div", {class: "card"}, ...factSpaces.map(sp => inSpace(sp, () => {
            const path = dayPath(sp);
            return trkNode(sp, path, [factSpaces.length > 1 ? spaceBadge(sp) : null, dayTrackersBlock(path, {add: sp === trkHome})]);
          })), sheetsToday(day));
    folds.append(el("section", {class: "today-trk-wrap"},
      el("div", {class: "sec-h"}, el("h2", {}, "Trackers"), trackers ? el("span", {class: "sub"}, String(trackers)) : null),
      trkBody));
  }
  if (!who && state.context) {
    const here = oldestTodosForContext(state.context);
    if (here.length) {
      folds.append(el("section", {class: "today-ctx-wrap"},
        el("div", {class: "sec-h"}, el("h2", {}, "@" + state.context), el("span", {class: "sub"}, here.length + " open")),
        tasksBy(here, "Nothing open in @" + state.context + ".")));
    }
  }
  if (folds.children.length) c.append(folds);
  return c;
}
