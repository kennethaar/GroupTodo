function viewHorizons(){
  if (!HORIZON_SINGLE_SPACE) {
    const one = state.horizonArea;
    return one && Spaces.get(one) && LOADED.has(one) ? horizonsOfArea(one) : horizonsLadder();
  }
  const c = el("div", {class: "wrap"});

  const areas = areaList(), goals = goalList();
  /* Only what this area actually runs counts as empty, or an area with no
     purpose by design would sit under the hero for ever. */
  const texts = ["vision", "purpose"].filter(horizonActive);
  const nothing = !areas.length && !goals.length && !texts.some(k => getHorizon(k).length);

  if (nothing) {
    c.append(el("div", {class: "hero"},
      el("h2", {}, "Horizons"),
      el("div", {style: "font-size:16px;font-weight:600;margin-bottom:2px"}, "Altitude, not just a list"),
      el("p", {}, (texts.length ? "Purpose, vision, goals and responsibilities are" : "Goals and responsibilities are") +
                  " what make your projects mean something. " +
                  "Nothing is created for you - the wizard asks, you answer."),
      el("div", {class: "acts"},
        el("button", {class: "btn primary", onclick: () => openHorizonsWizard(0)}, "Run the setup wizard"))));
  }

  /* #507 bottom up: what you keep up first, then goals, vision and purpose.
     Projects and next actions are views of their own, so they are not here.
     A horizon not written yet folds into one line instead of an empty box. */
  const parts = [], notYet = [];
  const put = node => parts.push(node);
  for (const row of activeHorizons()) {
    const h = horizonMeta(row.key);
    if (!["purpose", "vision", "goals", "areas"].includes(h.key)) continue;
    if ((h.key === "purpose" || h.key === "vision") && !getHorizon(h.key).length) { notYet.push([h.name, () => editHorizonText(h.key, h)]); continue; }
    if (h.key === "goals" && !goals.length) { notYet.push([h.name, () => newGoalPrompt()]); continue; }
    if (h.key === "purpose" || h.key === "vision") {
      put(horizonRow(h, textHorizonCard(h.key, h),
        el("button", {class: "btn sm ghost", onclick: () => editHorizonText(h.key, h)}, "Edit")));
    } else if (h.key === "goals") {
      const card = el("div", {class: "card"});
      for (const g of goals) {
        const name = baseName(g);
        const live = projectsForGoal(name).filter(p => ["1", "3"].includes(statusDirOf(p)));
        card.append(el("div", {class: "prow"},
          el("button", {class: "nm", style: "text-align:left", onclick: () => openPage(g)}, pageTitle(g)),
          el("button", {class: "chip b", onclick: () => openAreaPickerFor(g)},
            areaOfGoal(g) ? areaOfGoal(g) : "no responsibility"),
          live.length ? el("span", {class: "chip"}, live.length + " projects")
                      : el("span", {class: "chip miss b", onclick: () => newProjectPrompt(np => { setGoalOfProject(np, name); openPage(np); })},
                          "no project")));
      }
      card.prepend(addBtnRow("Add a goal", () => newGoalPrompt()));
      put(horizonRow(h, card));
    } else if (h.key === "areas") {
      const card = el("div", {class: "card"});
      if (!areas.length) card.append(el("div", {class: "empty"}, h.ask));
      for (const a of areas) {
        const name = baseName(a);
        const projects = projectsInArea(name);
        const open = projects.reduce((n, p) => n + openTodoCount(p), 0);
        card.append(el("div", {class: "prow"},
          el("button", {class: "nm", style: "text-align:left", onclick: () => openPage(a)}, name),
          projects.length ? el("span", {class: "sub"}, projects.length + (projects.length === 1 ? " project" : " projects")) : null,
          open ? el("span", {class: "chip"}, open + " open") : null,
          el("button", {class: "btn sm ghost", onclick: () => newProjectPrompt(np => { setAreaOfProject(np, name); openPage(np); })},
            "+ project")));
      }
      const orphans = unassignedProjects();
      if (orphans.length) {
        card.append(el("div", {class: "dash-item", style: "color:var(--warn)"},
          el("span", {}, orphans.length === 1 ? "1 project has no responsibility" : orphans.length + " projects have no responsibility"),
          el("span", {class: "fix", onclick: () => openAreaPicker(orphans[0])}, "Assign")));
      }
      card.prepend(addBtnRow("Add a responsibility", () => newAreaPrompt()));
      put(horizonRow(Object.assign({}, h, {name: "Responsibilities in " + V.space}), card));
    }
  }

  parts.reverse(); notYet.reverse();
  c.append(...parts);
  if (notYet.length) c.append(horizonsNotYet(notYet));

  // What this area's journal is for, once it says (#185).
  const aims = intentions();
  if (aims.length) c.append(el("div", {class: "section"},
    el("h3", {}, el("span", {}, "Intentions · what the journal is for"),
      el("span", {style: "margin-left:auto"}, el("button", {class: "btn sm ghost", onclick: () => openPage(INTENTIONS_PATH)}, "open"))),
    el("div", {class: "card"}, ...aims.map(t => el("div", {class: "dash-item", translate: "no", html: renderInline(t)})))));

  c.append(el("div", {class: "section"},
    el("button", {class: "btn ghost", onclick: () => openHorizonsWizard(0)}, "Run the horizons wizard")));
  return c;
}
