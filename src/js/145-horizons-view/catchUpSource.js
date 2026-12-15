/* Catch up (#516): the prompt for an AI that can read your mail, chats and
   meetings, and the short references in it. First every waiting-for in the
   area, also one on a day page, with the day it began, searched from there:
   an answer to it settles it (#516 follow-up). Then the active and waiting
   projects with your own open tasks; projects done since the look-back day
   (30 days at least) are named so the AI does not offer them as new; the
   area's contexts are listed so a new next action comes with one. Your own
   Also look for and Leave out lines go in, and a message marked Not an
   answer is named on its waiting-for. Names are not hidden (#345 does that for
   a message): the AI has to match people in your mail to your waiting-fors.
   The code is the last line, and the answer starts with it: a prompt cut off
   on its way in is noticed (catchUpRead).
   refs: "T1" -> {path, block, title, proj, who}, "P1" -> {path, proj: path}. */
function catchUpSource(from = catchUpSince(), code = catchUpCode()) {
  const refs = new Map(), waiting = [], lines = [];
  const iso = days => new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
  const since = [from, iso(CATCHUP_DONE_DAYS)].sort()[0];
  const projects = c => [...V.pages.keys()].filter(p => statusDirOf(p) === c && !isHorizonPage(p))
    .sort((a, b) => pageTitle(a).localeCompare(pageTitle(b)));
  const projOf = a => a.projectPath && getPage(a.projectPath) ? a.projectPath : null;
  const wrong = catchUpWrong();
  let p = 0, t = 0;
  for (const a of leafActions().filter(a => a.state === "WAIT" && a.block)) {
    const k = "T" + (++t), page = getPage(a.path), who = waitingPersonOf(a.block, page), title = plainTitle(a.block.title);
    const at = (/(\d{4}-\d{2}-\d{2})\.md$/.exec(a.path) || [])[1] || addedDate(a.block);
    refs.set(k, {path: a.path, block: a.block, title, proj: projOf(a), who});
    const not = wrong.filter(w => w.path === a.path && w.title === title).map(w => w.day);
    waiting.push(k + " " + (who && !title.includes(who) ? who + ": " : "") + title +
      (at ? " (since " + at + ")" : "") + (not.length ? " (not the message of " + not.join(", ") + ")" : ""));
  }
  for (const [c, head] of [["1", "active"], ["3", "waiting"]]) {
    for (const path of projects(c)) {
      const pr = "P" + (++p);
      refs.set(pr, {path, proj: path});
      const outcome = trim(getPage(path).props.outcome || "");
      lines.push(pr + " " + pageTitle(path) + (c === "3" ? " (" + head + ")" : "") + (outcome ? " — outcome: " + plainTitle(outcome) : ""));
      for (const a of projectActions({space: V.space, path}).filter(a => OPEN_STATES[a.state] && a.state !== "WAIT" && a.block)) {
        const k = "T" + (++t), title = plainTitle(a.block.title), due = dueDate(a.block);
        refs.set(k, {path: a.path || path, block: a.block, title, proj: path});
        lines.push("  " + k + " " + title + (due ? " (due " + due + ")" : ""));
      }
    }
  }
  const done = projects("0").filter(path => {
    let last = "";
    walkBlocks(getPage(path).blocks || [], b => { const d = closedOn(b); if (d && d > last) last = d; });
    return last >= since;
  });
  const list = v => v.split(/\r?\n/).map(s => trim(s.replace(/^[-*•]\s*/, ""))).filter(Boolean);
  const part = (head, l) => l.length ? ["", head, ...l.map(s => "- " + s)] : [];
  const today = todayISO(), ctx = contextList();
  const text = [
    "Help me keep my task lists current. Search my email (sent and received), chats, meetings, meeting transcripts " +
      "and calendar from " + from + " to today, " + today + ". For the list I AM WAITING FOR, search from the date on " +
      "each line instead. Search broadly and read all the results before you answer.",
    "",
    "WHAT TO LOOK FOR",
    "1. Answers from other people to what I am waiting for: they did it, sent it, decided it or said when it comes.",
    "2. What I have done myself. Mail and messages I sent are the best proof. Being at a meeting is not work done.",
    "3. Dates that moved, news on a project, and new things I promised or was asked to do.",
    "When sources disagree, the latest wins. Merge repeats. Leave out newsletters, notifications and what belongs to others. " +
      "When you are unsure it is mine, include it: I decide. An automatic reply is not an answer. Never invent a line, a date or a link.",
    "",
    "Answer in one code block. Its first line is CATCHUP and the code on the last line of this prompt. " +
      "Then one line per change and nothing else, in these forms:",
    "REPLY <T ref> ALL <date> | <person> | <what they answered, in a few words> | <my next action, or NONE>",
    "REPLY <T ref> PART <date> | <person> | <what they answered, in a few words> | NONE",
    "DONE <T ref> <date>    a task of mine that I finished",
    "DID <date> | <P ref, or NONE> | <what I did, past tense>    finished work that has no task below",
    "DUE <T ref> <new date>",
    "NOTE <T or P ref> <news, in one sentence>",
    "WAIT <P ref> <person> | <what> | <date, or NO-DATE>    something new I now wait for",
    "WAIT <T ref> <person> | <date, or NO-DATE>    a task of mine that someone else now does",
    "NEXT <P ref> <action> @<context>    a new next action, starting with a verb, and where it is done",
    "TODO <action> @<context> | <date, or NO-DATE>    a new action of mine in none of the projects",
    "PROJECT <title> | <outcome> | <first next action>    a new commitment of more than one step",
    "ALL means it settles what I am waiting for. PART means I still wait for the rest. Dates are YYYY-MM-DD, the day it happened.",
    "End every line with | and one bare link to the email, chat or meeting. Write NO-LINK when you have none. " +
      "Write names of people as plain text.",
    ...(ctx.length ? ["My contexts: " + ctx.map(c => "@" + c).join(", ") + "."] : []),
    "Use only the references below.",
    ...part("ALSO LOOK FOR", list(catchUpAlso())),
    ...part("ALWAYS LEAVE OUT", list(catchUpLeave())),
    ...(waiting.length ? ["", "I AM WAITING FOR", ...waiting] : []),
    ...(lines.length ? ["", "MY PROJECTS (P) AND OPEN TASKS (T)", ...lines] : []),
    ...(done.length ? ["", "DONE SINCE " + since + " (do not offer these again)", ...done.map(path => "- " + pageTitle(path))] : []),
    "",
    "Code: " + code,
  ].join("\n");
  return {text, refs, code};
}
