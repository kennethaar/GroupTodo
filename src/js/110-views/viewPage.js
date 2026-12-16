function viewPage() {
  const path = state.pagePath;
  if (!path || !V.pages.has(path)) { state.view = "today"; return viewToday(); }
  const kind = pageKind(path);
  const c = el("div", {class: "wrap" + (isJournalPath(path) && multiSpace() ? " jwide" : "")});
  const code = isHorizonPage(path) ? null : statusDirOf(path);
  const tracker = isTrackerPage(path) ? trackerOfPage(path) : null;
  const icon = kind === "context" ? trim(getPage(path)?.props?.icon || "")
    : tracker && trackerGroup(tracker)?.code === "i" ? tapIcon({name: tracker, raw: ""}) : "";

  // The area it lives in is also where you move it from: the same menu as Alt+S.
  const badge = spaceBadge(V.space, true);
  if (badge && Spaces.list.length > 1) {
    const space = V.space;
    badge.style.cursor = "pointer";
    badge.title = "Lives in the " + space + " area. Click to move it to another (Alt+S)";
    badge.onclick = () => openItemSpacePicker({space, path});
  }
  const kindLabel = tracker ? "Tracker"
    : code && PROJ_STATUS_META[projectVisualState(path)] ? PROJ_STATUS_META[projectVisualState(path)].label + " project"
    : PAGE_KIND_ONE[kind] || "Page";
  c.append(el("div", {class: "pcrumbs"}, badge, el("span", {}, kindLabel)));
  // A tracker is renamed on every line it is on, so its page's name goes with Rename below.
  const named = !isJournalPath(path) && !tracker;
  const titleEl = el("h1", {
    class: "ptitle", contenteditable: named ? "true" : "false", spellcheck: "true",
    title: named ? "Click to rename · " + path : path,
    onkeydown: e => {
      if (e.key === "Enter") { e.preventDefault(); e.target.blur(); }
      else if (e.key === "Escape") { e.preventDefault(); e.target.textContent = pageTitle(path); e.target.blur(); }
    },
    onblur: e => {
      const next = trim(e.target.textContent);
      if (next && next !== inSpace(space, () => pageTitle(path))) inSpace(space, () => renamePage(path, next));
      else e.target.textContent = inSpace(space, () => pageTitle(path));
    },
  }, pageTitle(path));
  // A tracker's folder has no page of its own: up from it is the Trackers view.
  c.append(tracker ? el("div", {class: "parentline"}, el("span", {class: "up", "aria-hidden": "true"}, "↑"),
      el("span", {class: "pl", role: "link", tabindex: "0", onclick: () => go("trackers"),
        onkeydown: e => { if (e.key === "Enter") go("trackers"); }}, "Trackers"))
    : parentLine(V.space, path) || "");
  // Holistic page header (#566): Plan, Pin left (sidebar), Pin right, Share, Focus, ⋯.
  const space = V.space, pinned = isSidePinned(space, path), sidePinned = isPinned(path);
  const leftLabel = sidePinned ? "Unpin from the sidebar" : "Pin to the sidebar (left)";
  const pinLabel = pinned ? "Unpin from the right" : "Pin to the right: it stays while you move about";
  const hdrIc = d => el("span", {html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"}).firstChild;
  c.append(el("div", {class: "pagehead"}, icon ? el("span", {class: "picon"}, icon) : null, titleEl,
    el("div", {class: "acts"},
      code && !SIDE_DRAWING ? el("button", {class: "btn sm ghost npmbtn", title: "Natural planning: why, outcome, ideas, next actions (w n)",
        onclick: () => npmOpen(space, path)}, svgIcon(ICON_SPARKLE), " " + npmLabel(space, path)[0]) : null,
      el("button", {class: "btn sm ghost sidepin" + (sidePinned ? " on" : ""), title: leftLabel,
        "aria-label": leftLabel, "aria-pressed": String(sidePinned),
        onclick: () => inSpace(space, () => togglePin(path))}, hdrIc('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>')),
      SIDE_DRAWING ? null : el("button", {class: "btn sm ghost panepin" + (pinned ? " on" : ""), title: pinLabel,
        "aria-label": pinLabel, "aria-pressed": String(pinned),
        onclick: () => pinned ? unpinSide() : pinToSide(space, path)}, hdrIc('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>')),
      el("button", {class: "btn sm ghost sharebtn", title: "Copy link, file path, AI prompt, or share page",
        onclick: () => openShareMenu(path, space)}, hdrIc('<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>'), " Share"),
      putsBack(path) && getPage(path).blocks.length ? el("button", {class: "btn sm ghost", title: "What was refiled here, to put back",
        onclick: () => inSpace(space, () => openPutBack(path))}, "Put back") : null,
      el("button", {class: "btn sm ghost", title: "More", "aria-label": "More", onclick: () => openPageMenu(path, space)}, "⋯"),
      // Focus stands in the top right corner (#323); a chapter has it in its own bar.
      SIDE_DRAWING ? null : presentButton(path),
      SIDE_DRAWING || isChapterPage(path) ? null : focusButton("page", "btn sm ghost"))));
  // Who else has this page open, quietly; hereDraw fills it in (#408).
  if (!SIDE_DRAWING) c.append(el("div", {class: "herenote", "aria-live": "polite", data: {space: V.space, path}}));

  if (tracker) c.append(trackerPageLine(tracker));
  if (isTemplatePath(path)) c.append(templateHelp());
  if (kind === "person") {
    // #494 a task added on a person's page is theirs to do.
    if (!SIDE_DRAWING && !samePerson(personName(path), whoAmI())) c.append(addTaskRow({who: personName(path)}));
    c.append(personPanel(personName(path), path));
  }
  if (kind === "recipe") c.append(recipeBar(path));
  if (code) { const plan = npmPanel(path); if (plan) c.append(plan); }

  // A chapter of the book (#244): Outline or Prose, and today's words.
  const chapter = !SIDE_DRAWING && isChapterPage(path), prose = chapter && bookMode() === "prose";
  if (chapter) followChapter(path);
  if (chapter) c.append(chapterBar(path));
  /* Hide done (#321), offered only where something is done. Linked References
     has its own switch; the page remembers both. A day page only hides: its
     switch is the one for all journals (#332), shown on every day, and one
     switch serves all areas when the day is drawn side by side. */
  const day = isJournalPath(path);
  const columns = !SIDE_DRAWING && state.view === "page" && day;
  const closed = prose ? 0 : columns
    ? visibleSpaces().filter(n => LOADED.has(n)).reduce((n, sp) => n + inSpace(sp, () => closedLineCount(getPage(journalPath(journalDate(path)))?.blocks || [])), 0)
    : closedLineCount(getPage(path).blocks);
  const hideDone = (closed > 0 || day) && doneHidden(path, "page");
  if (closed || (day && !prose)) c.append(fbar(switchBtn("Hide done", hideDone,
    () => setDoneHidden(path, "page", !doneHidden(path, "page")), closed || null)));
  // #494 a project starts with "+ Add a task": it lands at the end of its lines.
  if (code && !SIDE_DRAWING) c.append(addTaskRow({path}));
  c.append(el("div", {class: "section"}, outlineFor(path, prose ? {prose: true, newText: "New paragraph"}
    : {facts: true, hideDone})));
  if (tracker) c.append(trackerPreview(tracker));
  if (isStateList(path)) c.append(...tasksOfTypeSections(path));
  /* The outline shows this page's own lines. A task written in a day page with
     [[1/this project]] is this project's too; it shows once, in Linked
     References at the foot, ticked there and edited where it lives (#322). */
  if (code) {
    const time = projectTimeSection(path);
    if (time) c.append(time);
    const clocked = projectClockSection(path);
    if (clocked) c.append(clocked);
    const cost = projectCostSection(path);
    if (cost) c.append(cost);
  }
  if (kind === "context") {
    const ctx = path.slice(DIRS.contexts.length + 1).replace(/\.md$/i, "");
    const all = nextActions(), here = all.filter(a => inContext(a, ctx));
    if (ctxHasKids(ctx)) c.append(fbar(ctxKidsChip(all.filter(a => inContext(a, ctx, true) && a.context !== ctx).length)));
    if (!SIDE_DRAWING) c.append(addTaskRow({context: ctx}));
    c.append(section("Things you can do here", here.length, taskCard(here, "Nothing open here.", {inCtx: ctx})));
    // Rooms in a home, tools in a toolbox: where you put one context inside another.
    c.append(el("div", {class: "section"}, el("button", {class: "textbtn ctxnest",
      onclick: () => relChildPicker({path, space: V.space})}, "+ Put a context inside @" + ctx)));
  }
  if (kind === "org" || kind === "area") {
    const name = baseName(path);
    const ps = workingProjects().filter(r => r.space === V.space &&
      (kind === "org" ? projectOrgs(r).some(o => o.toLowerCase() === name.toLowerCase())
                      : areaOfProject(r.path) === name));
    c.append(section("Projects", ps.length, pagedCard(ps, projectRow, "None yet.")));
    if (kind === "area") c.append(areaStakeholdersSection(path));
  }
  /* Who works there, and everything still open that is theirs: what names the
     organisation on its line, and what its people carry or are named in. */
  if (kind === "org") {
    const name = baseName(path), who = orgPeople(name);
    const people = peopleRows().filter(r => who.some(n => samePerson(n, r.name)));
    c.append(section("People", people.length, pagedCard(people, personRow,
      "Nobody yet. Open a person's page and say where they work, or name them Anna Berg - " + name + ".")));
    const open = orgOpenWork(name);
    c.append(section("Open", open.length, taskCard(open, "Nothing open names " + name + " or its people.")));
    const tell = informAbout({name, org: true}).length || stakeIn({name, org: true}).length;
    c.append(el("div", {class: "section"},
      tell ? el("button", {class: "btn sm ghost", onclick: () => openSendUpdate({name, org: true})}, svgIcon(ICON_MAIL), " Send " + name + " an update") : null,
      el("div", {style: tell ? "margin-top:8px" : ""}, stakeholderLine({name, org: true}))));
  }
  // The other pages in its namespace, when it has one: Work, Work/Clients, Work/Clients/Acme.
  const ns = namespaceSection(path);
  if (ns) c.append(ns);
  // A day page: the projects dated that day (#440).
  const dayProjects = dayProjectsSection(path);
  if (dayProjects) c.append(dayProjects);
  const linkedReferences = el("div", {class: "deferred-backlinks"});
  c.append(linkedReferences);
  deferPageSection(linkedReferences, () => backlinksSection(path));
  return c;
}
