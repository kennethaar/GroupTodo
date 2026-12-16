/* #501 Talking to <name>: narrowed to one person during a call or meeting,
   showing both what they owe you and what you meant to raise with them (from
   Next @agenda and your own tasks naming them), with a quick + Add row. */
function viewWaitingTalk(whoSlug) {
  const c = el("div", {class: "wrap tlist"});
  const noneSlug = slugPerson(WAIT_NOBODY);
  const allWait = waitingRows();
  const allTalk = waitTalkPeople();
  const entry = allTalk.find(p => p.key === whoSlug);
  const isNone = whoSlug === noneSlug;
  const name = isNone ? WAIT_NOBODY
    : entry ? entry.name
    : (allWait.find(a => slugPerson(waitName(a)) === whoSlug) ? waitName(allWait.find(a => slugPerson(waitName(a)) === whoSlug)) : null)
    || (peopleRows().find(p => slugPerson(p.name) === whoSlug)?.name)
    || whoSlug;
  const shown = name === WAIT_NOBODY ? "Unassigned" : name;
  const first = firstNameOf(shown);
  const owes = allWait.filter(a => slugPerson(waitName(a)) === whoSlug)
    .sort((x, y) => (isWaitLate(y) - isWaitLate(x)) || ((waitAgeDays(y) ?? -1) - (waitAgeDays(x) ?? -1)));
  const raise = isNone ? []
    : askingAbout(name).filter(a => !owes.some(w => w.block === a.block));
  const askBtn = !isNone && (owes.length || raise.length)
    ? el("button", {type: "button", class: "btn sm ghost",
        onclick: () => isMember(name) ? openPersonPage(name) : openAskForUpdate(name)},
        isMember(name) ? "Open " + first + "\u2019s page" : "Ask " + first + " for an update")
    : null;
  const head = vhead(isNone ? "Unassigned" : "Talking to " + shown, null,
    askBtn, waitTalkPicker("Switch person \u25BE", whoSlug));
  head.prepend(el("div", {class: "vback"},
    el("button", {type: "button", class: "textbtn",
      onclick: () => go("waiting", {sub: "list", waitWho: null, waitFollow: false})}, "\u2039 Waiting for")));
  if (!isNone) head.querySelector("h1").prepend(avatarNode(shown, 28), " ");
  c.append(head);

  // Quick add row tailored to this person: either they owe you or you raise it with them.
  if (!isNone) {
    let mode = PREF.get("waiting.talkAdd", "wait") === "ask" ? "ask" : "wait";
    const input = el("input", {type: "text", autocomplete: "off", spellcheck: "true"});
    const bWait = el("button", {type: "button", class: "wtalk-mode"}, first + " owes me");
    const bAsk = el("button", {type: "button", class: "wtalk-mode"}, "I ask " + first);
    const syncMode = () => {
      bWait.classList.toggle("on", mode === "wait");
      bAsk.classList.toggle("on", mode === "ask");
      bWait.setAttribute("aria-pressed", String(mode === "wait"));
      bAsk.setAttribute("aria-pressed", String(mode === "ask"));
      const ph = mode === "wait" ? "Add what " + first + " owes you" : "Add something to raise with " + first;
      input.placeholder = ph;
      input.setAttribute("aria-label", ph);
    };
    bWait.onclick = e => { e.preventDefault(); mode = "wait"; PREF.set("waiting.talkAdd", mode); syncMode(); input.focus(); };
    bAsk.onclick = e => { e.preventDefault(); mode = "ask"; PREF.set("waiting.talkAdd", mode); syncMode(); input.focus(); };
    syncMode();
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") { input.value = ""; input.blur(); return; }
      if (e.key !== "Enter") return;
      e.preventDefault();
      const raw = trim(input.value);
      if (!raw) return;
      input.value = "";
      if (mode === "wait") {
        const made = captureLine(raw);
        if (!made) return;
        assignBlock(made.path, made.block, name, true);
        touch(made.path);
        notify("Waiting on " + name + ".");
      } else {
        const line = /\[\[p\//.test(raw) ? raw : raw + " [[p/" + name + "]]";
        captureLine(line);
        notify("Added to raise with " + first + ".");
      }
      render();
      const again = $("#content .addrow input");
      if (again) again.focus();
    });
    c.append(el("label", {class: "addrow wtalk-add"},
      el("span", {class: "addplus", "aria-hidden": "true"}, "+"), input,
      el("span", {class: "addwhere wtalk-modes"}, bWait, bAsk)));
  }

  const card = el("div", {class: "card wonecard"});
  card.append(el("div", {class: "group jgroup wgroup wgin"},
    el("span", {class: "wsec"}, "Owes you"),
    el("span", {class: "n"}, String(owes.length))));
  if (owes.length) for (const a of owes) card.append(taskRow(a, {waiting: name}));
  else card.append(el("div", {class: "wtalk-empty-row"}, isNone ? "Nothing unassigned." : "Nothing " + first + " owes you right now."));

  if (!isNone) {
    card.append(el("div", {class: "group jgroup wgroup wgin"},
      el("span", {class: "wsec"}, "To raise with " + first),
      el("span", {class: "n"}, String(raise.length)),
      el("span", {class: "wquiet wsec-aside"}, "from Next \u00b7 @agenda")));
    if (raise.length) {
      for (const a of raise) {
        const row = taskRow(a, {});
        row.querySelectorAll(".chip.who").forEach(ch => { if (/^to ask /i.test(ch.textContent)) ch.remove(); });
        card.append(row);
      }
    } else {
      card.append(el("div", {class: "wtalk-empty-row"}, "Nothing else to raise with " + first + "."));
    }
  }
  c.append(card);
  return c;
}
