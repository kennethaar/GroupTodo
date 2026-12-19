/* Onto the project the lines are already in, the one the AI named, or a new
   one. The lines it came from stay where they are, with a link to it. */
function applyPlanAnswer(src, raw) {
  const parsed = parsePlanAnswer(raw);
  const plans = (parsed.plans || [parsed]).filter(p => p.actions.length);
  if (!plans.length) {
    notify("No next action in that. Paste the AI's whole answer: the project name and a TODO or WAIT line.", "warn");
    return false;
  }
  if (!src.project && plans.some(p => !p.name)) { notify("No project name in that: it is the first line of the answer.", "warn"); return false; }
  const space = src.space;
  const before = new Map(), created = [], madeTargets = [], done = [];
  const keep = p => { if (p && !before.has(p) && getPage(p)) before.set(p, structuredClone(getPage(p))); };
  inSpace(space, () => {
    for (const plan of plans) {
      const fields = plan.fields.map(f => ({...f, value: planFixLine(f.value, false)}));
      for (const a of plan.actions) a.title = planFixLine(a.title, true);
      let target = plans.length === 1 && src.project && getPage(src.project.path) ? src.project.path : planFindProject(plan.name);
      let made = false, added = plan.actions.length;
      if (target) {
        keep(target);
        const fresh = plan.actions.filter(a => !planHasAction(target, a.title));
        added = fresh.length;
        for (const a of fresh) getPage(target).blocks.push(planActionBlock(a));
      } else {
        const loose = plan.actions.filter(a => !fields.some(f => f.actions.includes(a)));
        const blocks = fields.map(f => {
          const b = newBlock({title: trim(f.label + " " + f.value)}, false);
          b.children = f.actions.map(planActionBlock);
          return b;
        }).concat(loose.map(planActionBlock));
        target = createProjectPage(plan.name, blocks);
        made = true;
        madeTargets.push(target);
      }
      const page = getPage(target);
      const vision = fields.find(f => f.key === "vision");
      if (vision && vision.value && !trim(page.props.outcome || "")) page.props.outcome = vision.value;
      const stake = fields.filter(f => f.key === "stakeholders").map(f => f.value).join(" ");
      for (const [prop, pfx] of [["with", "p/"], ["org", "o/"]]) {
        const have = linksIn(String(page.props[prop] || "")).map(l => trim(l.split("][")[0]).toLowerCase());
        const add = linksIn(stake).map(l => trim(l.split("][")[0]))
          .filter(l => l.startsWith(pfx) && !have.includes(l.toLowerCase()) && !(pfx === "p/" && samePerson(l.slice(2), whoAmI())));
        if (add.length) page.props[prop] = [trim(page.props[prop] || ""), ...add.map(l => "[[" + l + "]]")].filter(Boolean).join(", ");
      }
      touch(target);
      created.push(...createLinkedPages(serializePage(page)));
      // The lines it came from keep their place, and point at each project.
      const ref = "[[" + pageRef(target) + "]]";
      const links = b => linksIn(b.title).some(l => findExistingPage(trim(l.split("][")[0])) === target);
      const from = getPage(src.path);
      if (from && src.path !== target) {
        if (src.kind === "email") {
          if (!from.blocks.some(links)) { keep(src.path); from.blocks.push(newBlock({title: "Planned as " + ref}, false)); touch(src.path); }
        } else {
          let first = null;
          walkBlocks(from.blocks, b => { if (b.id === src.ids[0]) first = b; });
          if (first && !links(first)) { keep(src.path); first.title = trim(first.title + " " + ref); touch(src.path); }
        }
      }
      done.push({target, made, actions: added, completed: statusDirOf(target) === "0"});
    }
    noteTodoTouched();
  });
  pushUndo({run: () => inSpace(space, () => {
    for (const [p, snap] of before) { const pg = getPage(p); if (pg) { Object.assign(pg, structuredClone(snap)); touch(p); } }
    for (const p of [...created, ...madeTargets]) if (getPage(p)) removePage(p);
    render();
    notify("Put back as it was.");
    return true;
  })});
  render();
  if (done.length === 1) {
    const d = done[0], title = inSpace(space, () => pageTitle(d.target));
    if (!d.actions) notify("“" + title + "” has that next action already, so it was not added again.", "info", {label: "Open", run: () => openPageIn(space, d.target)});
    else notify((d.made ? "Made the project “" + title + "”" : "Added to “" + title + "”") +
      (d.actions === 1 ? " with its next action." : " with " + d.actions + " actions.") + " Ctrl+Z takes it back.",
      "info", {label: "Open", run: () => openPageIn(space, d.target)});
    if (d.completed)
      notify("“" + title + "” was completed.", "warn", {label: "Reopen it", run: () => inSpace(space, () => setProjectStatus(d.target, "1"))});
  } else {
    const total = done.reduce((n, d) => n + d.actions, 0);
    notify("Planned " + done.length + " projects with " + total + " actions. Ctrl+Z takes them back.",
      "info", {label: "Open first", run: () => openPageIn(space, done[0].target)});
    for (const d of done.filter(x => x.completed)) {
      const title = inSpace(space, () => pageTitle(d.target));
      notify("“" + title + "” was completed.", "warn", {label: "Reopen it", run: () => inSpace(space, () => setProjectStatus(d.target, "1"))});
    }
  }
  planOfferNameMatch(space, created);
  return true;
}
