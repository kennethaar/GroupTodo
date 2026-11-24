/* Lists you keep, apart from the projects: a routine sitting in the project
   list makes the project list look permanently unfinished. */
function viewRoutines() {
  /* #504 one place for things that come back: Checklists, Chores and
     Trackers are its readings, each shown once it has something in it. */
  const sub = subNow();
  const head = () => vhead("Routines", "things that come back", newBtn("checklist", () => newChecklistPrompt()), viewSeg("routines"));
  if (sub === "chores" || sub === "trackers") {
    const v = sub === "chores" ? viewChores() : viewTrackers();
    const old = v.querySelector(".vhead");
    if (old) old.replaceWith(head()); else v.prepend(head());
    return v;
  }
  const c = el("div", {class: "wrap"});
  // Things you use, not setup: they left Settings for a place of their own (#397).
  c.append(head());
  const lists = checklistPages();
  /* Two families (#405). A routine is a checklist with a rhythm and a template a
     checklist whose run makes a project, so they share one list, told apart by
     the chip. Task types and word lists are never run: they set what a line can
     hold, so they sit apart. */
  const isVocab = pth => isStateList(pth) || isWordList(pth);
  const GROUPS = [
    {label: "Checklists", test: pth => !isVocab(pth),
     blurb: "Steps you run. Run one when you need it, or give it a rhythm and it comes back. " +
            "A template makes a new project each time."},
    {label: "Line vocabularies", test: isVocab,
     blurb: "What a line can hold. A task type is the stages a task moves through - ordered, awaited, delivered; " +
            "Ctrl+Enter moves it on. A word list is the words offered on lines that start with its mark."},
  ];
  const iconOf = pth => isProjectTemplate(pth) ? "\u221e" : isStateList(pth) ? "\u2630" : isWordList(pth) ? "\u2261"
    : isRoutine(pth) ? "\u21bb" : "\u2611";
  /* The weekly review is a routine like the others, and the one everybody has,
     so it is always here -- as the built-in steps until you edit it. */
  const steps = reviewSteps().reduce((k, g) => k + g.steps.length, 0);
  c.append(section("The weekly review", null, el("div", {class: "card"},
    el("div", {class: "listblurb"}, "The steps the weekly review walks you through. Add your own, reword or drop any."),
    el("div", {class: "prow"},
      el("span", {class: "st st-2"}, svgIcon(ICON_REPEAT)),
      el("button", {class: "nm", style: "text-align:left", onclick: editReviewSteps}, "Weekly review"),
      el("span", {class: "chip"}, "weekly"),
      el("span", {class: "sub"}, steps + " steps" + (ownReviewList() ? "" : ", built in")),
      el("button", {class: "btn sm ghost", onclick: editReviewSteps}, "Edit steps"),
      el("button", {class: "btn sm primary", onclick: () => go("review", {sub: "steps"})}, "Review")))));
  lists.splice(0, lists.length, ...lists.filter(p => p !== REVIEW_LIST_PATH && p !== ASK_OWN_PATH && p !== INFORM_OWN_PATH && p !== FEELINGS_PATH));
  // Empty, the three descriptions ARE the content: this is the one screen where
  // the difference between them is worth a paragraph.
  if (!lists.length) {
    const card = el("div", {class: "card"});
    card.append(el("div", {class: "empty", style: "text-align:left"},
      ...GROUPS.map(g => el("div", {style: "margin:8px 0"},
        el("div", {}, g.label),
        el("div", {style: "color:var(--fg3);font-size:12.5px;line-height:1.5"}, g.blurb)))));
    c.append(section("Checklists and vocabularies", null, card));
    return c;
  }

  const f = textFilter("checklists", "Filter checklists and vocabularies", lists, pth => pageTitle(pth) + " " + pth, (hits, q) => {
    const out = [];
    for (const g of GROUPS) {
      const mine = hits.filter(g.test).sort((x, y) => isProjectTemplate(x) - isProjectTemplate(y));
      if (!mine.length) continue;
      const card = el("div", {class: "card"});
      card.append(el("div", {class: "listblurb"}, g.blurb));
      for (const pth of mine) {
        const items = flattenBlocks(getPage(pth).blocks).length;
        const cta = isVocab(pth) ? "Open" : isProjectTemplate(pth) ? "New project" : "Run";
        card.append(el("div", {class: "prow"},
          el("span", {class: "st " + (isProjectTemplate(pth) ? "st-1" : "st-2")}, iconOf(pth)),
          el("button", {class: "nm", style: "text-align:left", onclick: () => openPage(pth)}, pageTitle(pth)),
          canSchedule(pth) ? el("button", {class: "chip", title: "When it comes round", onclick: () => openRoutineSchedule(pth)}, routineSummary(pth))
            : isProjectTemplate(pth) ? el("span", {class: "chip"}, "new project")
            : isRoutine(pth) && !isStateList(pth) ? el("span", {class: "chip"}, cadenceOf(pth)) : null,
          el("span", {class: "sub"}, isStateList(pth) ? stagesOf(pth).map(s => s.name).join(" → ")
            : isWordList(pth) ? "on " + (trim(getPage(pth).props.lines || "") || "no") + " lines"
            : items + (items === 1 ? " step" : " steps")),
          el("button", {class: "btn sm primary", onclick: () => isVocab(pth) ? openPage(pth) : openRunChecklist(pth)}, cta)));
      }
      out.push(section(g.label, mine.length, card));
    }
    return out.length ? out : emptyCard(noMatch(q, "Nothing here yet."));
  });
  c.append(el("div", {class: "fbar", style: "margin-top:20px"}, f.input), f.host);
  return c;
}
