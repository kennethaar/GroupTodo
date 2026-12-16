/* A person's page says what they are carrying, and for somebody outside the
   space, the way to ask them about it -- the only way their list ever gets
   shorter is you asking. Their lists are GTD's two for a person: what you are
   waiting for from them (what they are doing, for somebody in the area), and
   the agenda, your own tasks that name them, which is what to raise next time
   you talk. A line that is both is shown once, under what you wait for. */
function personPanel(name, path) {
  const mine = samePerson(name, whoAmI());
  const open = openActionsOf(name);
  const agenda = mine ? [] : askingAbout(name).filter(a => !open.some(w => w.block === a.block));
  const seen = lastSeenOf(name);
  // At home but not in the app: their tasks stay tasks, ticked off for them (#236).
  const home = !mine && !isMember(name) && isHousehold(name);
  const box = el("div", {class: "section"});
  box.append(el("div", {class: "personhead"}, avatarNode(name, 48),
    el("div", {style: "min-width:0;flex:1"},
      el("div", {class: "sub"}, mine ? "This is you." : isMember(name) ? "In this area" + (seen ? " · last seen " + seen : "")
        : home ? "Household: takes turns at the chores and gets the points. Tick theirs off for them."
        : "Not using this area, so everything with their name on it is something you are waiting for."),
      mine ? null : el("div", {class: "acts"},
        isMember(name) ? null : el("button", {class: "btn sm ghost householdbtn", "aria-pressed": String(home),
          title: "Somebody at home who does not use GroupToDo. They take turns at the chores and get the points.",
          onclick: () => {
            const at = path || personPath(name);
            if (!getPage(at)) putPage(at, pageTemplateFor("p", name));
            setHousehold(at, !home);
          }}, home ? [svgIcon(ICON_CHECK), " Household"] : "Household"),
        isMember(name) || home ? null : el("button", {class: "btn sm" + (open.length + agenda.length ? " primary" : " ghost"),
          onclick: () => openAskForUpdate(name)}, "Ask " + firstNameOf(name) + " for an update"),
        informAbout({name}).length || stakeIn({name}).length ? el("button", {class: "btn sm ghost",
          onclick: () => openSendUpdate({name})}, "Send " + firstNameOf(name) + " an update") : null,
        el("button", {class: "btn sm ghost", onclick: () => importUpdateFromFile()}, "Import a reply"),
        el("button", {class: "btn sm ghost", onclick: () => importUpdatePasted()}, "Paste a reply")))));
  if (path) box.append(personWorksAt(name, path));
  if (!mine) box.append(el("div", {class: "section"}, stakeholderLine({name})));
  const first = firstNameOf(name);
  box.append(mine || isMember(name) || home
    ? section("Next actions", open.length, taskCard(open, mine ? "Nothing on your plate." : "Nothing on " + first + "'s plate."))
    : section("Waiting for", open.length, taskCard(open, "Not waiting for anything from " + first + ".")));
  if (agenda.length) {
    // #494 your tasks that name them: to do for them or to raise with them. The page says who, so no chip does.
    const card = taskCard(agenda, "");
    card.querySelectorAll(".chip.who").forEach(c => { if (/^to ask /.test(c.textContent)) c.remove(); });
    box.append(section("Your tasks", agenda.length, card,
      el("span", {class: "h3aside", title: "Your own tasks that name " + first}, "that name " + first)));
  }
  return box;
}
