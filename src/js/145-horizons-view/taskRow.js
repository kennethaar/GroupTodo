function taskRow(a, opts) {
  // A list in the Journal draws its rows the Journal's way (#160).
  const jr = !!(opts && opts.journal);
  // An action shown from another space must be edited IN that space, or the
  // change would be written through the active space's backend.
  /* #494 a row reads tick · title. Outside the Journal a context written at
     the very end of the line is said by the header above or the page you are
     on, so the words do not say it again. One in the middle of the sentence
     stays where it was typed: the sentence is kept whole (#315). */
  const link = "[[c/" + (a.context || "") + "]]", body = a.title.trimEnd();
  const atEnd = !jr && a.context && opts && (opts.grouped || opts.inCtx === a.context) && body.toLowerCase().endsWith(link.toLowerCase());
  const words = atEnd ? body.slice(0, body.length - link.length).trimEnd() : a.title;
  const title = el("div", {class: "t-title", html: estHtml(words) + renderInline(titleForLine(words))});
  /* Waiting for lists the row under who has it, so a chip saying the same
     again is noise there (#372); how long it has waited is said instead. */
  const waitUnder = opts && opts.waiting;
  let chips = chipsFor(a, jr ? opts : {}).filter(c => !(c.classList.contains("asg") &&
    (pillInTitle(title, c, a.assignee) || (waitUnder && a.assignee && samePerson(a.assignee, waitUnder)))));
  /* The words are shown as written, @context and all, and that says the
     context (#315). A chip is drawn only when the words do not say it -- a
     context from the line above -- and never under a context's own header.
     In the Journal the project is the line above. */
  let lead = null, eyebrow = null;
  // A chore written on its room's own page: the room is said once, by its pill (#209).
  if (opts && (opts.nextNow || jr) && a.context && a.projectPath === contextPath(a.context))
    chips = chips.filter(c => !c.classList.contains("proj"));
  const ctxChip = chips.find(c => c.classList.contains("ctx"));
  const ctxShown = ctxChip && !(opts && opts.grouped) && !title.querySelector(".wikilink.ctx") ? ctxChip : null;
  if (ctxChip) chips = chips.filter(c => c !== ctxChip);
  if (jr) {
    lead = ctxShown;
    eyebrow = chips.find(c => c.classList.contains("proj")) || null;
    if (eyebrow) {
      eyebrow.className = "t-eyebrow";
      eyebrow.tabIndex = 0;
      eyebrow.setAttribute("role", "button");
      eyebrow.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); openProjectChipMenu(a); }
      });
    }
    chips = chips.filter(c => c !== eyebrow);
  }
  else if (ctxShown) title.prepend(ctxShown);
  // #499 Quiet state word beside the round tick for Doing, Waiting or custom stages
  // (Waiting for › List already groups by person and puts custom stages on line 2).
  if (!waitUnder) { const sw = stateWord(a.state, a.block); if (sw) title.prepend(sw); }
  // The Journal's columns already say the area.
  const pills = [!jr && multiSpace() && a.space ? spaceBadge(a.space) : null, ...chips.filter(c => !c.classList.contains("when"))].filter(Boolean);
  const info = chips.filter(c => c.classList.contains("when"));
  const linger = a.state === "WAIT" && LINGER.get(a.block.id);
  if (linger) info.unshift(el("span", {class: "chip linger", data: {until: String(linger.until)}},
    el("span", {class: "secs"}, lingerSays(linger.until)),
    el("button", {class: "textbtn", onclick: e => { e.stopPropagation();
      LINGER.delete(a.block.id);
      inSpace(a.space, () => setBlockState(a.path, a.block, linger.was)); render(); }}, "Undo")));
  const row = el("div", {
    class: "task" + (jr ? " jrow" + (lead ? "" : " noctx") : "") + (state.selected === a.block.id ? " sel" : ""),
    data: {state: a.state || "", id: a.block.id, space: a.space || V.space, path: a.path},
    // A link inside the title is the link's click, not the row's: pressing
    // [[go/todos]] has to go to Todos rather than open the action panel on top
    // of it. The delegated handler on #content does the following.
    onclick: e => {
      if (e.target.closest("[data-link]")) return;
      inSpace(a.space, () => openTaskDetail(a.path, a.block, a.space));
    },
  });
  /* The same box as on the day page, its word always inside: whether a row
     is a plain to do or a stage of a task type is the first thing to read. */
  const chk = el("div", {class: "t-chk"},
    holdable(el("button", {
      class: "tick", data: {state: a.state || ""},
      title: a.state === "DONE" ? "Done. Click to undo, or press and hold for more" : "Mark done, or press and hold for more",
    }, ...tickParts(a.state, a.block)), () => {
      keepFocus(idSel(".task", a.block.id, ".tick"), null);
      rowSetState(a, () => setBlockState(a.path, a.block, a.state === "DONE" ? "TODO" : "DONE", {nextNow: !!(opts && opts.nextNow)}));
    }, () => stateMenu(a)));
  const menu = el("button", {class: "iconbtn t-menu", title: "More: the states, refile, open the page", "aria-label": "More",
    onclick: e => { e.stopPropagation(); taskRowMenu(a); }}, "\u22EF");
  /* #499 Waiting for draws Next's round tick, so a stage of a task type
     (Ordered, Delivered) is said on the second line instead of in the box. */
  const stage = waitUnder && a.block && stageLabel(a.block);
  if (stage) info.unshift(el("span", {class: "chip tstage"}, stage));
  /* A to do of somebody in the area, under their name: theirs, not yours --
     said in words, as "to ask Emma" says what is yours. */
  if (waitUnder && !a.mention && a.state !== "WAIT" && waitUnder !== WAIT_NOBODY)
    info.unshift(el("span", {class: "chip theirs"}, firstNameOf(waitUnder) + "\u2019s"));
  /* #501 Waiting for shows age as a right-aligned pill (quiet / amber / red),
     and quiet asked/snoozed status on line 2. */
  const waitAgeEl = waitUnder && waitAgeDays(a) != null
    ? el("span", {class: "t-age wait-age " + waitAgeTone(a),
        title: "Waiting " + waitDaysText(waitAgeDays(a))}, waitDaysText(waitAgeDays(a)))
    : null;
  if (waitUnder && a.block) {
    const snooze = followUntil(a.block);
    const asked = askedDays(a.block);
    if (snooze && snooze > todayISO())
      info.push(el("span", {class: "wsnooze"}, "check again " + humanDate(snooze)));
    else if (asked === 0)
      info.push(el("span", {class: "wsnooze"}, "nudged today"));
    else if (asked != null && asked > 0)
      info.push(el("span", {class: "wsnooze"}, "asked " + waitDaysText(asked) + " ago"));
  }
  /* #494 management by exception: a second line only for what needs you --
     late, due today, unread -- and the project, which tells routine tasks for
     different clients apart (he decided, 2026-12-16). A later date, a start date and who
     has it wait on the row, shown when you point at it or focus it; a tap
     opens the task. Waiting for keeps its line: there the age is the point. */
  // Waiting for keeps age visible; Agenda keeps every task's due/start date visible (#500).
  const quietOf = c => !(waitUnder && c.matches(".t-age")) && !(opts && opts.agenda && c.matches(".when")) && c.matches(".asg, .urg, .t-age, .sp, .msg:not(.unread), .when:not(.late):not(.today):not(.linger):not(.miss):not(.flagged)");
  const split = !jr;
  const quiet = split ? [...pills, ...info].filter(quietOf) : [];
  const loud = c => !quiet.includes(c);
  const mPills = pills.filter(loud), mInfo = info.filter(loud);
  const meta = mPills.length || mInfo.length ? el("div", {class: "t-meta"},
    el("span", {class: "t-pills"}, ...mPills),
    el("span", {class: "t-info"}, ...mInfo)) : null;
  const hush = quiet.length ? el("span", {class: "t-quiet"}, ...quiet) : null;
  if (jr) row.append(...[chk, lead, title, eyebrow, meta, menu].filter(Boolean));
  else row.append(el("div", {class: "t-lead"}, chk, menu), el("div", {class: "t-body t-one"}, ...[title, hush, meta].filter(Boolean)), ...(waitAgeEl ? [waitAgeEl] : []));
  return row;
}
