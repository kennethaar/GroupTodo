function lineMeta(b, path = null, readonly = false) {
  const out = [];
  // A highlight says its page in the PDF (#547).
  const hl = hlParse(b);
  if (hl) out.push(hlChip(b, hl, path, readonly));
  const due = dueDate(b);
  if (b.state && due && OPEN_STATES[b.state]) {
    const {words, ago} = dueText(due, dueWhen(b)?.time);
    const cls = (due < todayISO() ? "late" : due === todayISO() ? "today" : "") + (ago ? " ago" : "");
    // A page shown read-only, or a line with no page to write to, keeps the plain pill.
    out.push(path && !readonly ? duePill({path, block: b, space: V.space, due}, cls, words)
      : el("span", {class: "chip " + cls, title: "Due " + humanWhen(due, dueWhen(b)?.time)}, words));
  }
  if (repeatOf(b)) out.push(path && !readonly ? repeatPill(path, b) : el("span", {class: "chip"}, svgIcon(ICON_REPEAT), " " + repeatOf(b)));
  const who = b.state ? assigneeOf(b) : "";
  if (who && !samePerson(who, whoAmI())) out.push(path && !readonly
    ? el("span", {class: "chip who", tabindex: "0", role: "button",
        title: firstNameOf(who) + " has it - open the task or ask for an update",
        onclick: e => { e.stopPropagation(); openWhoMenu({name: who, path, block: b, space: V.space}, e.currentTarget); },
        onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); e.preventDefault();
          openWhoMenu({name: who, path, block: b, space: V.space}, e.currentTarget); } }},
        svgIcon(ICON_ARROW_RIGHT), " " + who)
    : el("span", {class: "chip who"}, svgIcon(ICON_ARROW_RIGHT), " " + who));
  // A message line, a pasted reply among them, says who said it and when (#370).
  if (isMessage(b)) out.push(el("span", {class: "chip said", title: "Said by " + msgAuthor(b)},
    svgIcon(ICON_CHAT), " " + [msgAuthor(b), msgAt(b) ? chatTime(msgAt(b)) : ""].filter(Boolean).join(" · ")));
  const said = messagesOf(b).length;
  if (said) out.push(el("span", {class: "chip msg" + (unreadCount(b) ? " unread" : "")}, svgIcon(ICON_CHAT), " " + said));
  // A meeting says when and with whom as chips of its own.
  const meet = isMeeting(b);
  if (meet) {
    // On its own day the time leads the line (meetLead), so it is not said again here.
    const when = [blockProp(b, "date") ? humanDate(dateIn(blockProp(b, "date"))) : "",
      meetLeads(b) ? "" : blockProp(b, "time") || ""].filter(Boolean).join(" ");
    if (when) out.push(el("span", {class: "chip"}, svgIcon(ICON_CLOCK), " " + when));
    const clash = meetLeads(b) && path ? meetClashes(b, getPage(path)) : [];
    if (clash.length) out.push(el("span", {class: "chip clash", title: "At the same time as " + clash.join(", ")},
      svgIcon(ICON_WARN), el("span", {class: "ctext"}, "Overlaps " + clash[0] + (clash.length > 1 ? " +" + (clash.length - 1) : ""))));
    if (blockProp(b, "attendees")) out.push(el("span", {class: "chip who"}, svgIcon(ICON_MEETING), " " + linkWords(blockProp(b, "attendees"))));
    const join = meetJoinChip(b, path);
    if (join) out.push(join);
  }
  // A visit says its clock and its hours as one chip, which opens it again.
  const visit = isTimeLog(b);
  if (visit) out.push(timeLogChip(b, path));
  if (b.state) { const ck = clockChip(b, path); if (ck) out.push(ck); }
  const rest = Object.entries(b.props || {}).filter(([k, v]) => !BOOKKEEPING.test(k) && trim(v) && !isMessage(b)
    && !(meet && /^(date|time|attendees|join)$/i.test(k)) && !(visit && /^(in|out|hours)$/i.test(k)));
  // On a day page each value says, faintly, what you wrote the last time.
  const day = path && dayOfPath(path);
  if (rest.length) out.push(el("span", {class: "pkv"}, ...rest.flatMap(([k, v], i) => [
    i ? "  \u00B7  " : null,
    el("span", {html: esc(k) + ":: " + renderInline(v)}),
    day && isDayValueKey(k) ? prevValueEl(path, k.toLowerCase()) : null])));
  return out.length ? el("div", {class: "props"}, ...out) : null;
}
