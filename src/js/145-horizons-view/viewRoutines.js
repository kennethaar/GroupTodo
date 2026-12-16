/* Lists you keep, apart from the projects: a routine sitting in the project
   list makes the project list look permanently unfinished.
   #494 the page leads with what you use (P26): Checklists, with "+ Add a
   checklist" and the weekly review on top, rows with only their name, a real
   rhythm and Run. What you set up and rarely change -- task types and word
   lists, the update notes, the templates a new page starts from (named by
   what they make, P27) -- waits in a closed More at the foot. */
function viewRoutines() {
  const c = el("div", {class: "wrap"});
  // Things you use, not setup: they left Settings for a place of their own (#397).
  c.append(vhead("Routines", "Checklists you run, and the words your lines use."));
  const lists = checklistPages().filter(p => p !== REVIEW_LIST_PATH && p !== ASK_OWN_PATH && p !== INFORM_OWN_PATH && p !== FEELINGS_PATH);
  /* Two families (#405). A routine is a checklist with a rhythm and a template a
     checklist whose run makes a project, so they share one list, told apart by
     the chip. Task types and word lists are never run: they set what a line can
     hold, so they sit apart. */
  const isVocab = pth => isStateList(pth) || isWordList(pth);
  const iconOf = pth => isProjectTemplate(pth) ? "∞" : isStateList(pth) ? "☰" : isWordList(pth) ? "≡"
    : isRoutine(pth) ? "↻" : "☑";
  /* The weekly review is a routine like the others, and the one everybody has,
     so it is always the first checklist -- as the built-in steps until you edit it. */
  const reviewRow = () => el("div", {class: "prow"},
    el("span", {class: "st st-2"}, svgIcon(ICON_REPEAT)),
    el("button", {class: "nm", style: "text-align:left", onclick: editReviewSteps}, "Weekly review"),
    el("button", {class: "btn sm primary", onclick: () => go("review", {sub: "steps"})}, "Review"));
  /* The templates a new page starts from (8/1.md, 8/p.md...) are not
     checklists you run: named by what they make, not by their file's code. */
  const TPL_NAMES = [["1", "Project, Active"], ["3", "Project, Waiting for"], ["2", "Project, Someday"], ["0", "Project, Done"],
    ["-", "Project, Cancelled"], ["todo", "To do"], ["journals", "Day page"], ["page", "Page"], ["z", "Note"], ["p", "Person"],
    ["o", "Organisation"], ["c", "Context"], ["a", "Responsibility"], ["g", "Goal"], ["k", "Checklist"], ["m", "Email"], ["r", "Review of a book or film"]];
  const tpls = TPL_NAMES.map(([k, w]) => [join(DIRS.lists, k + ".md"), w]).filter(([pth]) => lists.includes(pth));
  /* Any other template the app knows by name; never a page that only lacks a
     type:: line -- an older checklist looks like that, and must keep its Run. */
  for (const pth of lists) if (baseName(pth) in TEMPLATE_DEFAULTS && !tpls.some(t => t[0] === pth)) tpls.push([pth, "Template: " + pageTitle(pth)]);
  const checklists = lists.filter(pth => !isVocab(pth) && !tpls.some(t => t[0] === pth));
  const vocabs = lists.filter(isVocab);
  // The words around an update sheet: a page of its own kind, not a list you run.
  const editAskOwn = () => openPage(ensureAskOwn());
  const noteRow = (label, path, open) => el("div", {class: "prow"},
    el("span", {class: "st st-2"}, svgIcon(ICON_MAIL)),
    el("button", {class: "nm", style: "text-align:left", onclick: open}, label),
    el("span", {class: "sub"}, V.pages.has(path) ? "personalized" : "built in"),
    el("button", {class: "btn sm ghost", onclick: open}, "Edit text"));
  // The words a = line offers: the Feelings Wheel until you make them your own (#214).
  const editFeelings = () => openPage(ensureFeelings());
  const row = pth => el("div", {class: "prow"},
    el("span", {class: "st " + (isProjectTemplate(pth) ? "st-1" : "st-2")}, iconOf(pth)),
    el("button", {class: "nm", style: "text-align:left", onclick: () => openPage(pth)}, pageTitle(pth)),
    // A rhythm is worth a chip; "as needed" is what a checklist is anyway.
    canSchedule(pth) && routineSummary(pth) !== AS_NEEDED ? el("button", {class: "chip", title: "When it comes round", onclick: () => openRoutineSchedule(pth)}, routineSummary(pth))
      : isProjectTemplate(pth) ? el("span", {class: "chip"}, "new project")
      : isRoutine(pth) && !isStateList(pth) && cadenceOf(pth) !== AS_NEEDED ? el("span", {class: "chip"}, cadenceOf(pth)) : null,
    isVocab(pth) ? el("span", {class: "sub"}, isStateList(pth) ? stagesOf(pth).map(s => s.name).join(" → ")
      : "on " + (trim(getPage(pth).props.lines || "") || "no") + " lines") : null,
    el("button", {class: isVocab(pth) ? "btn sm ghost" : "btn sm primary",
      onclick: () => isVocab(pth) ? openPage(pth) : openRunChecklist(pth)},
      isVocab(pth) ? "Open" : isProjectTemplate(pth) ? "New project" : "Run"));

  const f = textFilter("checklists", "Filter checklists", checklists, pth => pageTitle(pth) + " " + pth, (hits, q) => {
    const card = el("div", {class: "card"}, addRowFor("checklist", () => newChecklistPrompt(), {lift: false}),
      !q || /weekly|review/i.test(q) ? reviewRow() : null,
      ...hits.sort((x, y) => isProjectTemplate(x) - isProjectTemplate(y)).map(row));
    return [section("Checklists", hits.length + 1, card)];
  });
  // A filter box only once the list is long enough to need one.
  if (checklists.length >= 8) c.append(el("div", {class: "fbar"}, f.input));
  c.append(f.host);
  const more = 1 + vocabs.length + 2 + tpls.length;
  c.append(el("details", {class: "section fold"},
    el("summary", {}, "More", el("span", {class: "n"}, String(more))),
    el("h4", {class: "morehead"}, "Task types and word lists"),
    el("div", {class: "card"}, el("div", {class: "prow"},
      el("span", {class: "st st-2"}, "="),
      el("button", {class: "nm", style: "text-align:left", onclick: editFeelings}, "Feelings"),
      el("button", {class: "btn sm ghost", onclick: editFeelings}, "Open")), ...vocabs.map(row)),
    el("h4", {class: "morehead"}, "Notes when you ask for or send an update"),
    el("div", {class: "card"}, noteRow("Update note", ASK_OWN_PATH, editAskOwn),
      noteRow("Inform note", INFORM_OWN_PATH, () => openPage(ensureInformOwn()))),
    tpls.length ? el("h4", {class: "morehead"}, "Templates for new pages") : null,
    tpls.length ? el("div", {class: "card"}, ...tpls.map(([pth, w]) => el("div", {class: "prow"},
      el("span", {class: "st st-2"}, svgIcon(ICON.pages)),
      el("button", {class: "nm", style: "text-align:left", title: "What a new " + w.toLowerCase() + " starts with", onclick: () => openPage(pth)}, w),
      el("button", {class: "btn sm ghost", onclick: () => openPage(pth)}, "Edit")))) : null));
  return c;
}
