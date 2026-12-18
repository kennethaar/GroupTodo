function boardCard(a, opts = {}) {
  const title = el("div", {class: "bcard-title", html: estHtml(a.title) + renderInline(titleForRow(a.title))});
  const sw = opts.hideStateWord
    ? (a.block && stageLabel(a.block) ? stateWord(a.state, a.block) : null)
    : stateWord(a.state, a.block, {hideWait: state.view === "waiting"});
  if (sw) title.prepend(sw);
  const who = a.assignee ? el("span", {class: "chip who", tabindex: "0", role: "button",
    title: firstNameOf(a.assignee) + " has it - open the task or ask for an update",
    onclick: e => { e.stopPropagation(); openWhoMenu({name: a.assignee, path: a.path, block: a.block, space: a.space}, e.currentTarget); },
    onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); e.preventDefault();
      openWhoMenu({name: a.assignee, path: a.path, block: a.block, space: a.space}, e.currentTarget); } }},
    "\u2192 " + a.assignee) : null;
  const whoInTitle = pillInTitle(title, who, a.assignee);
  /* The same box as the list rows, so a card is ticked off where it stands:
     a tap is done, holding is every state. */
  const tick = holdable(el("button", {
    class: "tick", data: {state: a.state || ""},
    title: a.state === "DONE" ? "Done. Click to undo, or press and hold for more" : "Mark done, or press and hold for more",
  }, ...tickParts(a.state, a.block)), () => {
    rowSetState(a, () => setBlockState(a.path, a.block, a.state === "DONE" ? "TODO" : "DONE"));
  }, () => stateMenu(a));
  /* Reachable with Tab and opened with Enter, as a button would be: a card you
     cannot reach with Tab is a card half the people here cannot open. Not a
     button itself, since the box inside it is one. */
  const card = el("div", {
    class: "bcard", draggable: "true", role: "button", tabindex: "0",
    data: {id: a.block.id},
    // A link inside the title is the link's click, not the card's -- the same
    // rule the list rows follow, so [[go/todos]] goes to Todos.
    onclick: e => {
      if (boardPickClick(e, "task", a.block.id)) return;
      if (e.target.closest("[data-link]")) return;
      inSpace(a.space, () => openTaskDetail(a.path, a.block, a.space));
    },
    onkeydown: e => {
      if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.currentTarget.click(); }
    },
  },
    el("div", {class: "bcard-top"}, tick, title),
    el("div", {class: "bcard-meta"},
      multiSpace() && a.space ? spaceBadge(a.space) : null,
      a.project ? el("span", {class: "chip proj"}, a.project) : null,
      a.context && !opts.hideCtx ? el("button", {type: "button", class: "chip ctx", title: "Change context",
        onclick: e => { e.stopPropagation(); openContextChipMenu(a); }}, "@" + a.context) : null,
      a.due ? (({words, whole, cls, title}) => el("span", {class: "chip " + cls, title},
        whole && !isLate(a.block) ? words : humanDate(pillWhen(a.block, a.due).day)))(pillSays(a.block, a.due)) : null,
      a.mention ? el("span", {class: "chip who"}, "to ask " + firstNameOf(a.mention)) : null,
      whoInTitle ? null : who,
      opts.waiting && waitAgeDays(a) != null ? el("span", {class: "t-age wait-age " + waitAgeTone(a)}, waitDaysText(waitAgeDays(a))) : null,
      messagesOf(a.block).length ? el("span", {class: "chip msg"}, "\u25CB " + messagesOf(a.block).length) : null,
      // As on the list: only while Next is sorted by it, since the rows are shared.
      a._showUrgency && (state.view === "next" || state.view === "waiting") ? urgencyChip(a) : null));
  // A task that names two people stands in both their columns, as itself and
  // as something to ask; each card has to be told apart from the other.
  return makeCardDraggable(card, "task", {action: a}, a.block.id + (a.mention ? "~" + slugPerson(a.mention) : ""));
}
