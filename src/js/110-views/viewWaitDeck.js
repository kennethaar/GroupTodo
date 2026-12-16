/* #501 Follow-up deck: late waiting items one at a time, oldest first, with
   Nudge [1], Got it [2] and Still fine · a week [3]. Reached from the Waiting
   for head while any item is late, and from the weekly review. */
function waitDeckLate() {
  return waitingRows().filter(isWaitLate)
    .sort((x, y) => ((waitAgeDays(y) ?? -1) - (waitAgeDays(x) ?? -1)) || (x.title || "").localeCompare(y.title || ""));
}

function waitDeckAct(kind) {
  const lates = waitDeckLate();
  if (!lates.length) return;
  const idx = Math.min(WAIT_DECK.idx, lates.length - 1);
  const a = lates[idx];
  const who = waitName(a);
  const first = who === WAIT_NOBODY ? "" : firstNameOf(who);
  if (kind === "nudge") {
    if (who === WAIT_NOBODY) { inSpace(a.space, () => openTaskDetail(a.path, a.block, a.space)); return; }
    if (isMember(who)) { openPersonPage(who); return; }
    openAskForUpdate(who, a.block);
    return;
  }
  if (kind === "got") {
    const prev = a.block.state;
    WAIT_DECK.hist.push({space: a.space, path: a.path, block: a.block, kind: "got", prev});
    inSpace(a.space, () => setBlockState(a.path, a.block, "DONE"));
    notify("Got it.", "info", {label: "Undo", run: () => waitDeckUndo()});
    return;
  }
  if (kind === "snooze") {
    const prev = blockProp(a.block, FOLLOW_PROP) || "";
    const until = shiftISO(todayISO(), 7);
    WAIT_DECK.hist.push({space: a.space, path: a.path, block: a.block, kind: "snooze", prev});
    inSpace(a.space, () => {
      setBlockProp(a.block, FOLLOW_PROP, "[[" + until + "]]");
      touch(a.path);
    });
    clearMemo();
    render();
    notify("Checking again in a week" + (first ? " (" + first + ")" : "") + ".", "info", {label: "Undo", run: () => waitDeckUndo()});
  }
}

function waitDeckUndo() {
  const last = WAIT_DECK.hist.pop();
  if (!last) return;
  inSpace(last.space, () => {
    if (last.kind === "got") setBlockState(last.path, last.block, last.prev || "WAIT");
    else if (last.kind === "snooze") {
      if (last.prev) setBlockProp(last.block, FOLLOW_PROP, last.prev);
      else dropProp(last.block, FOLLOW_PROP);
      touch(last.path);
      clearMemo();
      render();
    }
  });
}

function viewWaitDeck() {
  const c = el("div", {class: "wrap tlist wdeck-wrap"});
  const lates = waitDeckLate();
  const inReview = !!reviewStripStep();
  const head = vhead("Follow up", lates.length ? lates.length + " late \u00b7 oldest first" : null,
    el("button", {type: "button", class: "textbtn",
      onclick: () => go("waiting", {sub: "list", waitFollow: false, waitWho: null})}, "See all"));
  if (!inReview) {
    head.prepend(el("div", {class: "vback"},
      el("button", {type: "button", class: "textbtn",
        onclick: () => go("waiting", {sub: "list", waitFollow: false, waitWho: null})}, "\u2039 Waiting for")));
  }
  c.append(head);

  if (!lates.length) {
    c.append(el("div", {class: "card wdeck-done"},
      el("div", {class: "wdeck-check", "aria-hidden": "true"}, "\u2713"),
      el("h2", {}, "All caught up"),
      el("p", {}, "Nothing late to follow up on right now."),
      el("button", {type: "button", class: "btn primary",
        onclick: () => go("waiting", {sub: "list", waitFollow: false, waitWho: null})}, "Back to Waiting for")));
    return c;
  }

  if (WAIT_DECK.idx >= lates.length) WAIT_DECK.idx = 0;
  const a = lates[WAIT_DECK.idx];
  const who = waitName(a);
  const shown = who === WAIT_NOBODY ? "Unassigned" : who;
  const first = who === WAIT_NOBODY ? "" : firstNameOf(who);
  const d = waitAgeDays(a);
  const tone = waitAgeTone(a);
  const asked = a.block ? askedDays(a.block) : null;
  const meta = [
    a.project,
    asked != null ? (asked === 0 ? "asked today" : "asked " + waitDaysText(asked) + " ago") : "never asked",
    a.due ? "Due " + humanDate(a.due) : null,
  ].filter(Boolean);

  const card = el("div", {class: "wdeck-card"},
    el("div", {class: "wdeck-top"},
      el("span", {class: "wdeck-who"}, who === WAIT_NOBODY ? null : avatarNode(who, 24), shown),
      d != null ? el("span", {class: "t-age wait-age " + tone}, waitDaysText(d)) : null),
    el("h2", {class: "wdeck-title", html: estHtml(a.title) + renderInline(titleForRow(a.title))}),
    meta.length ? el("div", {class: "wdeck-meta"}, ...meta.map(m => el("span", {}, m))) : null,
    el("div", {class: "wdeck-q"}, "What now?"));

  const acts = el("div", {class: "wdeck-acts"},
    el("button", {type: "button", class: "btn primary", onclick: () => waitDeckAct("nudge")},
      who === WAIT_NOBODY ? "Open task " : "Nudge " + first + " ", el("kbd", {}, "1")),
    el("button", {type: "button", class: "btn", onclick: () => waitDeckAct("got")},
      "Got it ", el("kbd", {}, "2")),
    el("button", {type: "button", class: "btn", onclick: () => waitDeckAct("snooze")},
      "Still fine \u00b7 a week ", el("kbd", {}, "3")));

  const foot = el("div", {class: "wdeck-foot"},
    el("span", {}, "Card " + (WAIT_DECK.idx + 1) + " of " + lates.length),
    WAIT_DECK.hist.length ? el("button", {type: "button", class: "textbtn", title: "Backspace",
      onclick: () => waitDeckUndo()}, "\u2039 Undo last") : null,
    lates.length > 1 ? el("button", {type: "button", class: "textbtn",
      onclick: () => { WAIT_DECK.idx = (WAIT_DECK.idx + 1) % lates.length; render(); }}, "Skip \u203a") : null);

  c.append(el("div", {class: "wdeck"}, card, acts, foot));
  return c;
}
