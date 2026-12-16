/* Holistic page ⋯ sheet (#566): grouped into scannable cards with zero
   "More tools" mystery meat, zero header duplicates, and a slim live filter. */
function openPageMenu(path, space = V.space) {
  const meta = inSpace(space, () => {
    const kind = pageKind(path), code = isHorizonPage(path) ? null : statusDirOf(path);
    return {
      kind, code, title: pageTitle(path),
      kindLabel: code && PROJ_STATUS_META[projectVisualState(path)]
        ? PROJ_STATUS_META[projectVisualState(path)].label + " project"
        : isTrackerPage(path) ? "Tracker" : PAGE_KIND_ONE[kind] || "Page",
      email: isEmailPage(path), journal: isJournalPath(path),
      checklist: kind === "checklist" && !isStateList(path) && !isWordList(path),
      projTpl: isProjectTemplate(path),
      sched: canSchedule(path), schedSum: canSchedule(path) ? routineSummary(path) : "",
      openFile: !!(V.backend && V.backend.openFile),
      tidy: slideTidyCount(path), dedup: dedupWritable(path),
      putBack: putsBack(path), archived: isArchived(path),
    };
  });
  const {code, kindLabel} = meta;
  const ic = d => el("span", {html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"}).firstChild;
  const runItem = fn => () => { closeModal(); inSpace(space, fn); };
  const row = (d, label, fn, kbd = "") => el("button", {type: "button", class: "pm-row", onclick: runItem(fn)},
    ic(d), el("span", {class: "pm-lbl"}, label), kbd ? el("span", {class: "pm-kbd"}, kbd) : null);
  const tile = (d, label, fn, searchText) => el("button", {type: "button", class: "pm-tile", data: {q: searchText}, onclick: runItem(fn)},
    ic(d), label);
  const group = (head, ...kids) => {
    const live = kids.filter(Boolean);
    return live.length ? el("div", {class: "pm-group"}, el("div", {class: "pm-ghead"}, head), ...live) : null;
  };

  const leftGroups = [];
  if (code) {
    leftGroups.push(group("Turn into", el("div", {class: "pm-tiles"},
      tile('<path d="M6 3h9l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>', "Note", () => projectToNote(path), "turn into note"),
      tile('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>', "To-do", () => projectToTodo(path), "turn into to-do todo task"),
      tile('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', "Responsibility", () => projectToArea(path), "turn into responsibility area alt+i"))));
    leftGroups.push(group("Project",
      row('<path d="M12 5v14M5 12h14"/>', "Add a next action", () => openAddNextAction(path)),
      row('<path d="M20 6 9 17l-5-5"/>', "Mark reviewed", () => { updateReviewed(path); render(); })));
  }
  if (meta.kind === "person") {
    leftGroups.push(group("Person",
      row('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
        "Export vCard (.vcf)", () => shareContact(path))));
  }
  if (meta.email) {
    leftGroups.push(group("Email",
      row('<path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>', "Reply", () => openMailNote(path, "reply")),
      row('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7"/><circle cx="12" cy="17" r=".6"/>', "Ask for news", () => openMailNote(path, "ask")),
      row('<path d="m15 14 5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>', "Forward", () => openMailNote(path, "forward")),
      row('<path d="M12 5v14M5 12h14"/>', "Add their answer", () => openMailAnswer(path))));
  }
  const tplItems = [];
  if (meta.checklist) {
    tplItems.push(row('<path d="M12 5v14M5 12h14"/>', meta.projTpl ? "New project from this" : "Add this to a page", () => openRunChecklist(path)));
  }
  if (meta.sched) {
    tplItems.push(row('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', "When it comes round", () => openRoutineSchedule(path), meta.schedSum));
  }
  if (tplItems.length) leftGroups.push(group("Routine", ...tplItems));

  const rightGroups = [
    group("Organize",
      row('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
        meta.journal ? "Move to folder" : "Rename or move", () => renamePrompt(path)),
      !meta.journal ? row('<path d="M17 3l4 4-4 4"/><path d="M3 7h18"/><path d="M7 21l-4-4 4-4"/><path d="M21 17H3"/>',
        "Move to another area", () => openItemSpacePicker({space, path}), "Alt+S") : null),
    group("Views & file",
      !meta.journal ? row('<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M10 10.5 6.5 7.5M14 10.5l3.5-3M14 13.5l3.5 3"/>',
        "Mind map", () => go("pages", {sub: "mindmap", graphFocus: (space || "") + "\u0000" + path})) : null,
      row('<path d="M4 6h16M4 12h16M4 18h10"/>', "Edit as plain text", () => editAllText({space, path, id: null})),
      row('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>', "Show in Explorer", () => revealInExplorer(path, space)),
      meta.openFile ? row('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>', "Open the file", () => openSourceFile(path)) : null,
      meta.tidy ? row('<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>', "Tidy slide marks", () => slideTidy(path)) : null,
      meta.dedup ? row('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>', "Remove duplicate lines", () => removeDuplicateLines([path])) : null,
      meta.putBack ? row('<path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>', "Turn off Put back", () => togglePutBack(path)) : null),
  ].filter(Boolean);

  const single = !leftGroups.length;
  const empty = el("div", {class: "pm-empty", style: "display:none"}, "No matching action");
  const grid = el("div", {class: "pm-grid"},
    single ? null : el("div", {class: "pm-col"}, ...leftGroups),
    el("div", {class: "pm-col"}, ...rightGroups),
    empty);
  const sheet = el("div", {class: "pm-sheet" + (single ? " single" : "")}, grid);

  const filter = el("input", {class: "pm-filter", placeholder: "Filter…", "aria-label": "Filter actions", autocomplete: "off"});
  const search = el("div", {class: "pm-search"},
    ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'), filter);
  filter.addEventListener("input", () => {
    const q = trim(filter.value).toLowerCase();
    let shown = 0;
    for (const item of grid.querySelectorAll(".pm-row, .pm-tile")) {
      const hay = (item.textContent + " " + (item.dataset.q || "")).toLowerCase();
      const hit = !q || hay.includes(q);
      item.style.display = hit ? "" : "none";
      if (hit) shown++;
    }
    for (const g of grid.querySelectorAll(".pm-group")) {
      const any = [...g.querySelectorAll(".pm-row, .pm-tile")].some(n => n.style.display !== "none");
      g.style.display = any ? "" : "none";
    }
    empty.style.display = shown ? "none" : "block";
  });
  filter.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const first = [...grid.querySelectorAll(".pm-row, .pm-tile")].find(n => n.style.display !== "none");
      if (first) { e.preventDefault(); first.click(); }
    }
  });

  const foot = [
    el("button", {type: "button", class: "btn ghost pm-foot-btn", onclick: runItem(() => toggleArchived(path))},
      ic('<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 13h4"/>'),
      meta.archived ? "Unarchive" : "Archive"),
    el("button", {type: "button", class: "btn ghost pm-foot-btn danger", onclick: runItem(() => deletePrompt(path))},
      ic('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/>'),
      "Delete"),
  ];
  modal({title: meta.title, hint: kindLabel, tools: search, body: sheet, foot, center: true});
}
