/* What the review page lists, each under the part of the review it is done
   in (phase), in David Allen's order: the journal's loose actions are the
   inbox (get clear); the action lists and the birthdays beside the
   calendar (get current); someday/maybe (get creative). Waiting for and
   the projects are shown on their own steps instead (#508). An action list is kind: "actions", so the weeks go after them. */
function reviewSections() {
  const acts = leafActions();
  return [
    {phase: "clear", id: "loose", title: "Journal actions without a project or responsibility", hint: "refile or let them go",
     items: looseActions(acts).map(a => ({text: a.title, sub: a.path, path: a.path, block: a.block,
       fix: "refile", act: () => { closeModal(); openRefile(a.path, a.block); }}))},
    {phase: "current", kind: "actions", id: "verb", title: "Actions without a physical verb", hint: "what would a camera see?",
     items: acts.filter(a => a.state === "TODO" && a.missingVerb).map(a => ({text: a.title, sub: a.path, path: a.path, block: a.block,
       fix: "add verb", act: () => { closeModal(); openVerbPicker(a.path, a.block); }}))},
    {phase: "current", kind: "actions", title: "Actions without a context", hint: "where can this be done?",
     items: acts.filter(a => a.state === "TODO" && a.missingContext).map(a => ({text: a.title, sub: a.path, path: a.path, block: a.block,
       fix: "add context", act: () => { closeModal(); promptAndInsertContext(a.path, a.block); }}))},
    {phase: "current", id: "birthdays", title: "Birthdays coming up", hint: "the next two weeks - a card, a call, a present?",
     items: upcomingBirthdays(14).map(x => ({text: x.name, sub: birthdayWhen(x), path: x.path, space: x.space,
       fix: "open", act: () => { closeModal(); openPageIn(x.space, x.path); }}))},
    {phase: "creative", title: "Someday / maybe", hint: "anything ready to become active?",
     items: projectsIn("2").map(p => ({text: pageTitle(p), sub: openTodoCount(p) + " actions", path: p,
       fix: "activate", act: () => { setProjectStatus(p, "1"); render(); }}))},
  ];
}
