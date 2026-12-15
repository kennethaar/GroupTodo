function viewProjects() {
  const sub = subNow();
  // The list is read top down, one project per row, so it keeps the reading width (#371).
  const c = el("div", {class: "wrap" + (sub === "list" || sub === "report" || sub === "hours" ? "" : " wide")});
  const org = state.org || "";
  /* Every name against every other, while the names are still coming in from
     the folder, would be paid again at each step of the read: the look-alikes
     wait until it is done. */
  const twins = LOADING.size ? 0 : projectTwins().length;
  const every = STATUS_CHIPS.flatMap(code => visibleProjects(code));
  const heldOf = r => inSpace(r.space, () => projectHold(r.path));
  /* #503 the status is remembered between visits, as To Do keeps a list as
     you left it. Done is Completed and Cancelled together, as on the board.
     All is still reached by a link (#444). */
  const picked = state.statusCode || PREF.get("projects.status", "1");
  const code = picked === "all" || picked === "done" ? picked : STATUS_DIRS[picked] ? picked : "1";
  const inCode = (r, k = code) => k === "all" || (k === "done" ? effStatus(r) === "0" || effStatus(r) === "-" : effStatus(r) === k);
  const pickStatus = k => { PREF.set("projects.status", k); go("projects", {statusCode: k}); };

  // #503 Timeline, Report, Hours, a template and the export wait under ⋯.
  const head = vhead("Projects", " ",
    twins ? el("button", {class: "textbtn twinbtn", title: "Projects with the same or nearly the same name",
      onclick: () => openTwins()}, svgIcon(ICON_WARN), " " + twins + " look alike") : null,
    newBtn("project", () => newProjectPrompt()),
    viewSeg("projects", [["New project from a template", () => openTemplatePicker()],
      ["Export all tasks", () => exportTasksCsv(allTasks(), "all-tasks")]]));
  head.classList.add("projhead");
  c.append(head);
  /* On a phone the look-alikes are a banner of their own, gone once put away
     until the number changes, and New project is the round button at the
     bottom right, where a thumb reaches it. */
  if (twins && PREF.get("projects.twinsHidden", 0) !== twins) {
    const banner = el("div", {class: "twinbanner"},
      el("button", {class: "twingo", title: "Projects with the same or nearly the same name", onclick: () => openTwins()},
        el("span", {}, svgIcon(ICON_WARN), " " + twins + " projects look alike"), el("span", {class: "chev", "aria-hidden": "true"}, "›")),
      el("button", {class: "iconbtn", "aria-label": "Put away", title: "Put away until the number changes",
        onclick: () => { PREF.set("projects.twinsHidden", twins); banner.remove(); }}, svgIcon(ICON_CLOSE)));
    c.append(banner);
  }
  c.append(el("button", {class: "fab", "aria-label": "New project", title: "New project",
    onclick: () => newProjectPrompt()}, "+"));

  if (sub === "timeline") { c.append(viewGantt()); return c; }
  if (sub === "report") { c.append(viewReport()); return c; }
  if (sub === "hours") { c.append(viewHours()); return c; }
  if (sub === "board") { c.append(viewProjectBoard()); return c; }

  /* #503 Area, Organisation and Person narrow the list; Needs you (late, or
     no next action) is a toggle of its own. Each is remembered. */
  const area = areaFilter(every, "projects.area");
  const person = PREF.get("projects.person", "");
  const inOrg = r => !org || projectOrgs(r).some(o => o.toLowerCase() === org.toLowerCase());
  const inPerson = r => !person || projectPeople(r).includes(person);
  const rows = every.filter(inOrg).filter(area.keep).filter(inPerson);
  /* All is every project, held ones too, each marked with its hold (#444).
     A single status keeps them in the folded On hold group under the list,
     and out of its count (#503). */
  const held = code === "all" ? [] : rows.filter(r => inCode(r) && heldOf(r)).sort((x, y) => heldOf(x).localeCompare(heldOf(y)));
  const putAway = hiddenCols("projects.status");
  const nHeld = rows.filter(heldOf).length;
  const statusChips = code === "all" ? shownChips("projects.status", "Statuses shown",
    [...STATUS_CHIPS.filter(k => putAway.has(k) || rows.some(r => effStatus(r) === k && !heldOf(r))),
      ...(nHeld || putAway.has(HOLD_CHIP) ? [HOLD_CHIP] : [])],
    k => k === HOLD_CHIP ? "On hold" : STATUS_LABEL[k],
    k => k === HOLD_CHIP ? nHeld : rows.filter(r => effStatus(r) === k && !heldOf(r)).length) : null;
  const inStatus = rows.filter(r => inCode(r) && (code !== "all" ? !heldOf(r)
    : !putAway.has(heldOf(r) ? HOLD_CHIP : effStatus(r))));
  inStatus.forEach(r => { r._all = code === "all" || code === "done"; r._held = code === "all" ? heldOf(r) : null; });
  const need = PREF.get("projects.need", "") === "1";
  const nNeed = inStatus.filter(r => projectNeeds(r).needs).length;
  const shown = need ? inStatus.filter(r => projectNeeds(r).needs) : inStatus;
  const psort = projectSort();
  psort.apply(shown);
  const word = {"1": "active", "3": "waiting for", "2": "someday", done: "done", all: "projects"}[code];
  head.querySelector(".sub")?.replaceChildren(inStatus.length + " " + word);

  const f = textFilter("projects", "Find a project", shown,
    r => [rowTitle(r), ...inSpace(r.space, () => pageAliases(r.path)), areaOfRow(r), ...projectOrgs(r), ...projectPeople(r)].join(" "),
    (hits, q) => hits.length ? projectList(hits)
      // #503 Needs you is remembered, so an empty list says why, with the way back.
      : need && !q && inStatus.length ? el("div", {class: "card empty needsnone"}, "Nothing needs you. ",
        el("button", {class: "textbtn", onclick: () => { PREF.set("projects.need", ""); render(); }}, "Show all"))
      : taskCard([], noMatch(q, code === "all" ? "No projects." : "No " + word + " projects.")));

  const nFilters = (area.cur ? 1 : 0) + (org ? 1 : 0) + (person ? 1 : 0);
  const filterBtn = el("button", {class: "btn sm pfilterbtn" + (nFilters ? " on" : ""), "aria-expanded": String(PROJ_FILTERS.open),
    onclick: () => { PROJ_FILTERS.open = !PROJ_FILTERS.open; render(); }}, "Filter" + (nFilters ? " · " + nFilters : "") + " ▾");
  const chipWord = {"1": "Active", "3": "Waiting for", "2": "Someday", done: "Done"};
  const needChip = nNeed || need ? fchip("Needs you", need, () => { PREF.set("projects.need", need ? "" : "1"); render(); }, nNeed) : null;
  if (needChip) { needChip.classList.add("needchip"); needChip.title = "Late, or no next action"; }
  const bar = fbar(searchBox(f.input),
    el("div", {class: "fchips"}, ...["1", "3", "2", "done"].map(k => fchip(chipWord[k], code === k,
      () => pickStatus(k), every.filter(r => inCode(r, k) && (k === "done" || !heldOf(r))).length)),
      needChip ? el("span", {class: "fdivider", "aria-hidden": "true"}) : null, needChip),
    filterBtn);
  bar.classList.add("projbar");
  c.append(bar);
  if (PROJ_FILTERS.open) c.append(projectFilters(every, area, person, psort));
  // A filter that is set always shows, with × to take it off.
  const set = [
    area.cur ? [area.cur === "-" ? "No area" : area.cur, () => area.set("")] : null,
    org ? [org, () => go("projects", {org: null})] : null,
    person ? [person, () => { PREF.set("projects.person", ""); render(); }] : null].filter(Boolean);
  if (set.length) c.append(el("div", {class: "fbar pfset"}, ...set.map(([w, off]) =>
    el("button", {class: "fchip pfchip", "aria-pressed": "true", title: "Take it off", onclick: off}, w + " ×"))));
  if (statusChips) c.append(statusChips);
  c.append(f.host);
  if (held.length) c.append(el("details", {class: "section fold"},
    el("summary", {}, "On hold", el("span", {class: "n"}, String(held.length))),
    projectList(held.map(r => Object.assign(r, {_held: heldOf(r), _all: false})))));
  return c;
}
