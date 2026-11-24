/* Follow up (#501): the late waiting-fors one at a time, oldest first, each
   with three answers -- Nudge them, Got it (it came: done), or Still fine
   (look again in a week). The list is for looking things up, on a call or in
   a meeting; this is for getting through them. The weekly review's Waiting
   for step opens it too. Keys 1 2 3, Esc stops. */
function openFollowUpDeck(rows, then = null) {
  const deck = rows.slice().sort((x, y) => waitAge(y) - waitAge(x));
  let i = 0;
  const next = () => { i++; draw(); };
  const draw = () => {
    closeModal();
    if (i >= deck.length) {
      notify(deck.length ? "All followed up." : "Nothing late to follow up.", "info");
      render();
      if (then) then();
      return;
    }
    const a = deck[i], who = waitName(a), days = waitAge(a);
    const nudge = () => { openAskForUpdate(who, a.block); next(); };
    const gotIt = () => { inSpace(a.space, () => setBlockState(a.path, a.block, "DONE")); next(); };
    const fine = () => { inSpace(a.space, () => { setDue(a.block, shiftISO(todayISO(), 7)); touch(a.path); }); next(); };
    const named = who && who !== WAIT_NOBODY;
    modal({title: "Follow up", hint: (i + 1) + " of " + deck.length + " · 1 / 2 / 3 · esc", center: true,
      body: el("div", {class: "fudeck"},
        el("div", {class: "fucard"},
          el("span", {class: "chip " + (days >= 14 ? "late" : "wait")}, days + (days === 1 ? " day" : " days")),
          el("h3", {}, titleForRow(a.title)),
          el("div", {class: "fuwho"}, (named ? who : "Nobody named") + (a.project ? " · " + a.project : "")),
          el("div", {class: "fuq"}, "What now?")),
        el("div", {class: "fuacts"},
          named ? el("button", {class: "btn primary", onclick: nudge}, "Nudge " + firstNameOf(who), el("kbd", {}, "1")) : null,
          el("button", {class: "btn", onclick: gotIt}, "Got it", el("kbd", {}, "2")),
          el("button", {class: "btn", onclick: fine}, "Still fine · a week", el("kbd", {}, "3")))),
      onKey: e => {
        const f = {"1": named ? nudge : null, "2": gotIt, "3": fine}[e.key];
        if (f) { f(); return true; }
        return false;
      }});
  };
  draw();
}
