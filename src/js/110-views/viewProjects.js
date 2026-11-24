function viewProjects() {
  const sub = subNow();
  // The list is read top down, one project per row, so it keeps the reading width (#371).
  const c = el("div", {class: "wrap" + (sub === "list" || sub === "report" || sub === "hours" ? "" : " wide")});
  const org = state.org || "";
  /* Every name against every other, while the names are still coming in from
     the folder, would be paid again at each step of the read: the look-alikes
     wait until it is done. */
  const twins = LOADING.size ? 0 : projectTwins().length;
  const head = vhead("Projects", org || "What you have committed to finishing",
    org ? el("button", {class: "textbtn", onclick: () => go("projects", {org: null})}, "× clear") : null,
    twins ? el("button", {class: "textbtn twinbtn", title: "Projects with the same or nearly the same name",
      onclick: () => openTwins()}, svgIcon(ICON_WARN), " " + twins + " look alike") : null,
    csvBtn(allTasks, "all-tasks", "Export all tasks"),
    tplBtn(), viewSeg("projects", [["Export all tasks", () => exportTasksCsv(allTasks(), "all-tasks")]]));
  head.classList.add("projhead");
  if (!org) head.classList.add("tagline");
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
  // Add where you are (#494): the one way to start a project, on a phone too.
  if (sub === "list" || sub === "board") c.append(addTaskRow({project: true}));
  const every = STATUS_CHIPS.flatMap(code => visibleProjects(code));
  const inOrg = r => !org || projectOrgs(r).some(o => o.toLowerCase() === org.toLowerCase());
  const orgs = allOrgNames();
  const orgSel = orgs.length ? fselect("Organisation", org, [["", "All organisations"], ...orgs.map(o => [o, o])],
    v => go("projects", {org: v || null})) : null;
  if (orgSel) orgSel.classList.add("right");

  // #510 Done, Time and Plan are one Reports reading.
  const tabOf = {report: "done", hours: "time", timeline: "plan"};
  if (tabOf[sub] || sub === "reports") { c.append(viewReports(tabOf[sub] || PREF.get("projects.reportTab", "done"))); return c; }
  if (sub === "board") { c.append(viewProjectBoard()); return c; }

  const area = areaFilter(every, "projects.area");
  /* All is every status in one list, so the numbers in "243 - Title" can be
     read off top to bottom, whichever folder each project sits in. */
  const code = state.statusCode === "all" ? "all" : STATUS_DIRS[state.statusCode] ? state.statusCode : "1";
  const inCode = r => code === "all" || effStatus(r) === code;
  const rows = every.filter(inOrg).filter(area.keep);
  const heldOf = r => inSpace(r.space, () => projectHold(r.path));
  /* All is every project, held ones too, each marked with its hold (#444).
     A single status keeps them in the folded On hold group under the list. */
  const held = code === "all" ? [] : rows.filter(r => inCode(r) && heldOf(r)).sort((x, y) => heldOf(x).localeCompare(heldOf(y)));
  /* All leaves out the statuses put away on the board, with a chip each to
     bring them back, so the list and the board agree. A hold is not a status
     but a hold:: field, so it has a key of its own among them. */
  const putAway = hiddenCols("projects.status");
  const nHeld = rows.filter(heldOf).length;
  const statusChips = code === "all" ? shownChips("projects.status", "Statuses shown",
    [...STATUS_CHIPS.filter(k => putAway.has(k) || rows.some(r => effStatus(r) === k && !heldOf(r))),
      ...(nHeld || putAway.has(HOLD_CHIP) ? [HOLD_CHIP] : [])],
    k => k === HOLD_CHIP ? "On hold" : STATUS_LABEL[k],
    k => k === HOLD_CHIP ? nHeld : rows.filter(r => effStatus(r) === k && !heldOf(r)).length) : null;
  const shown = rows.filter(r => inCode(r) && (code !== "all" ? !heldOf(r)
    : !putAway.has(heldOf(r) ? HOLD_CHIP : effStatus(r))));
  shown.forEach(r => { r._all = code === "all"; r._held = code === "all" ? heldOf(r) : null; });
  const psort = projectSort();
  psort.apply(shown);
  const f = textFilter("projects", "Filter projects", shown,
    r => [rowTitle(r), ...inSpace(r.space, () => pageAliases(r.path)), areaOfRow(r), ...projectOrgs(r), ...projectPeople(r)].join(" "),
    /* #503 every project in sight, one line each: no paging, no "show more"
       -- people keep fifty to seventy-five active projects. */
    (hits, q) => hits.length ? el("div", {class: "card plist"}, ...hits.map(projectLine))
      : taskCard([], noMatch(q, code === "all" ? "No projects." : "No " + STATUS_LABEL[code].toLowerCase() + " projects.")));
  // #503 the head says how many, and nothing more: fewer is better, but no cap.
  const sub0 = head.querySelector(".sub");
  if (sub0 && !org && code !== "all") sub0.textContent = shown.length + " " + STATUS_LABEL[code].toLowerCase();
  const nFilters = (area.cur ? 1 : 0) + (org ? 1 : 0);
  const filterBtn = area.opts.length || orgs.length ? el("button", {class: "iconbtn sheetbtn" + (nFilters ? " on" : ""),
    "aria-label": "Filter" + (nFilters ? " (" + nFilters + ")" : ""), title: "Area and organisation",
    onclick: () => openProjectFilters(area, orgs)}, svgIcon(ICON_FUNNEL), nFilters ? el("small", {}, String(nFilters)) : null) : null;
  const sortBtn = el("button", {class: "iconbtn sheetbtn", "aria-label": "Sort", title: "Sort: " + psort.opts.find(o => o[0] === psort.sort)[1],
    onclick: () => openProjectSort(psort)}, svgIcon(ICON_SORT));
  const bar = fbar(searchBox(f.input), filterBtn, sortBtn,
    el("div", {class: "fchips"}, ...STATUS_CHIPS.map(k => fchip(STATUS_LABEL[k], code === k,
      () => go("projects", {statusCode: k}), rows.filter(r => effStatus(r) === k).length)),
      fchip("All", code === "all", () => go("projects", {statusCode: "all"}), rows.length)),
    area.sel, orgSel, psort.sel);
  bar.classList.add("projbar");
  c.append(bar, statusChips || "", f.host);
  if (held.length) c.append(el("details", {class: "section fold"},
    el("summary", {}, "On hold", el("span", {class: "n"}, String(held.length))),
    el("div", {class: "card"}, ...held.map(r => el("div", {class: "task prow2"},
      el("div", {class: "t-body"},
        el("div", {class: "t-title"}, el("button", {class: "textbtn", style: "font-weight:600",
          onclick: () => openPageIn(r.space, r.path)}, rowTitle(r))),
        el("div", {class: "t-meta"},
          el("button", {class: "chip b", title: "Change the day, or bring it back now",
            onclick: () => inSpace(r.space, () => openProjectHold(r.path))}, holdArrow(heldOf(r))),
          spaceTag(r.space))))))));
  return c;
}
