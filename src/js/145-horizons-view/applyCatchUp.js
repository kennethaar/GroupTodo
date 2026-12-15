/* Make the catch-up changes as chosen (#516); Skip makes nothing. New lines go
   on before tasks are marked done, so a project is never left without a next
   action in between. A new line (next action, to-do, project, a project's
   progress) is captured, not clarified: a plain line on today's page, under
   one heading marked as the AI's (by:: AI), with its context, date, outcome,
   source and a link to its project, a new project's first next action under
   it, and noted so Clarify takes it today. Then the mini review of those
   lines starts (cuRunStart, #516 follow-up). One Undo, on the toast or
   Ctrl+Z, puts every page back and takes away a page it made.
   An answer to a waiting-for is saved on it as the AI's message, on the day
   it came, whatever you chose; Got it settles it on that day, and the next
   action it brings is a new line. Wrong message saves nothing on the task: it
   is noted for the next prompt, with what to leave out. A task done, and work
   done with no task, are marked done on their day; the work goes on that
   day's page. Apply ticks Catch up with an AI in the review (#516 follow-up). */
function applyCatchUp(rows) {
  rows = rows.filter(r => r.kind === "reply" || r.choice !== "skip");
  if (!rows.length) return 0;
  const before = new Map(), made = [], captured = [], wasCaptured = PREF.get(CATCHUP_CAPTURED, "");
  const wasWrong = catchUpWrong(), wasLeave = catchUpLeave();
  const count = {settled: 0, done: 0, dates: 0, waits: 0, notes: 0, fresh: 0, wrong: 0};
  const link = r => r.url ? " [↗ " + catchUpLinkKind(r.url) + "](" + r.url + ")" : "";
  const stampOn = d => !d || d >= todayISO() ? nowStamp() : d + "T12:00:00Z";
  // The answers first: what they bring is a new line like the rest.
  const extra = [];
  for (const r of rows.filter(x => x.kind === "reply")) {
    if (r.choice === "wrong") {
      catchUpWrong([...catchUpWrong(), {path: r.path, title: plainTitle(r.block.title), day: r.day, url: r.url || null}]);
      const why = trim(r.why || ""), rules = catchUpLeave().split(/\r?\n/).map(trim).filter(Boolean);
      if (why && !rules.includes(why)) catchUpLeave([...rules, why].join("\n"));
      count.wrong++;
    } else if (r.choice === "got" && r.nextOn && trim(r.next || ""))
      extra.push({kind: r.proj ? "next" : "todo", proj: r.proj, path: r.proj, block: null, text: trim(r.next), ctx: "", url: r.url, choice: "take"});
  }
  rows = [...rows.filter(r => r.choice !== "wrong"), ...extra];
  const keep = p => { if (p && !before.has(p) && getPage(p)) before.set(p, structuredClone(getPage(p))); };
  const at = nowStamp(), me = whoAmI() || "Me";
  const source = url => "[" + catchUpLinkKind(url) + "](" + url + ")";
  const person = name => allPeople().map(personName).find(n => samePerson(n, name)) || name;
  const newProject = (title, code, blocks) => {
    if (code === "1") return createProjectPage(title, blocks);
    const path = join(STATUS_DIRS[code], slugify(title) + ".md");
    if (V.pages.has(path)) return path;
    const page = projectTemplateLines(slugify(title), code);
    if (blocks.length) page.blocks = blocks;
    putPage(path, page);
    return path;
  };
  const order = r => r.kind === "done" || r.kind === "reply" ? 1 : 0;
  // The heading the AI's lines go under, made with the first of them.
  let head = null, day = null;
  const lines = [];
  for (const r of [...rows].sort((x, y) => order(x) - order(y))) {
    // Where it was found stays on what it changed or made, as source::.
    const mark = b => { if (b && r.url) setBlockProp(b, "source", source(r.url)); };
    if (r.kind === "todo" || r.kind === "project" || r.kind === "next" || (r.kind === "note" && !r.block)) {
      const fresh = !V.pages.has(journalPath(todayISO())), path = ensureJournal(todayISO());
      if (fresh) made.push(path); else keep(path);
      if (!head) {
        const time = new Date().toLocaleTimeString(appLocale(), {hour: "2-digit", minute: "2-digit"});
        head = newBlock({title: CU_MARK + " Catch-up from AI · " + time, props: {by: "AI"}});
        getPage(path).blocks.push(head);
        day = path;
      }
      // Its project, linked, so the line is part of it wherever it is listed.
      const proj = r.proj && getPage(r.proj) ? "[[" + pageTitle(r.proj) + "]]" : "";
      const words = linkKnownNames(r.text + (r.ctx ? " [[c/" + r.ctx + "]]" : ""));
      const title = proj && !words.includes(proj) ? words + " " + proj : words;
      const b = stampAuthor(newBlock({title, props: {}}));
      if (r.date) setDue(b, r.date);
      if (r.outcome) setBlockProp(b, "outcome", r.outcome);
      mark(b);
      if (trim(r.next || "")) b.children = [stampAuthor(newBlock({title: linkKnownNames(trim(r.next)), props: {}}))];
      for (const x of [b, ...(b.children || [])]) { made.push(...createLinkedPages(x.title)); captured.push(clKey(path, x)); }
      head.children.push(b);
      lines.push(b, ...(b.children || []));
      touch(path);
      count.fresh++;
      continue;
    }
    if (r.kind === "did") {
      // Work done with no task: done, on the day it was done, under the AI's heading there.
      const fresh = !V.pages.has(journalPath(r.day)), dp = ensureJournal(r.day);
      if (fresh) made.push(dp); else keep(dp);
      const page = getPage(dp);
      let h = page.blocks.find(isCatchUpHead);
      if (!h) { h = newBlock({title: CU_MARK + " Catch-up from AI", props: {by: "AI"}}); page.blocks.push(h); }
      const proj = r.proj && getPage(r.proj) ? " [[" + pageTitle(r.proj) + "]]" : "";
      const b = stampAuthor(newBlock({state: "DONE", title: linkKnownNames(r.text) + proj, props: {}}));
      setBlockProp(b, "CLOSED", "[[" + r.day + "]]");
      setBlockProp(b, "done_by", me + " " + stampOn(r.day));
      mark(b);
      made.push(...createLinkedPages(b.title));
      h.children.push(b);
      touch(dp);
      count.done++;
      continue;
    }
    keep(r.path);
    if (r.kind === "reply") {
      postMessageAs(r.path, r.block, r.who + ": " + r.said + link(r), "AI", stampOn(r.day));
      if (r.choice === "got") { catchUpDoneOn(r.path, r.block, r.day); count.settled++; }
    } else if (r.kind === "done") { catchUpDoneOn(r.path, r.block, r.day || todayISO()); mark(r.block); count.done++; }
    else if (r.kind === "due") {
      if (r.choice === "start") setBlockProp(r.block, "SCHEDULED", whenValue(r.date));
      else setDue(r.block, r.date);
      mark(r.block);
      count.dates++;
    } else if (r.kind === "note" && r.block) { mark(postMessageAs(r.path, r.block, r.text, me, at)); count.notes++; }
    else if (r.kind === "wait" && r.block) {
      // A task that someone else now does waits on them.
      const who = person(trim(r.who || ""));
      setBlockState(r.path, r.block, "WAIT");
      r.block.title = trim(r.block.title) + " from [[p/" + who + "]]";
      made.push(...createLinkedPages(r.block.title));
      if (r.date) setDue(r.block, r.date);
      mark(r.block);
      count.waits++;
    } else if (r.kind === "wait") {
      // A new waiting-for on a project.
      keep(r.proj);
      const who = person(trim(r.who || ""));
      const title = r.text + " from [[p/" + who + "]]";
      const b = stampAuthor(newBlock({state: "WAIT", title, props: {}}));
      if (r.date) setDue(b, r.date);
      mark(b);
      made.push(...createLinkedPages(title));
      getPage(r.proj).blocks.push(b);
      stampAddedIfMissing(r.proj, b);
      touch(r.proj);
      count.waits++;
    }
    touch(r.path);
  }
  if (captured.length) {
    const prev = catchUpCaptured();
    PREF.set(CATCHUP_CAPTURED, JSON.stringify({day: todayISO(), keys: [...prev, ...captured]}));
  }
  noteTodoTouched();
  const wasTicked = catchUpTick(true);
  const back = () => {
    catchUpWrong(wasWrong);
    catchUpLeave(wasLeave);
    if (!wasTicked) catchUpTick(false);
    for (const [p, snap] of before) { const pg = getPage(p); if (pg) { Object.assign(pg, structuredClone(snap)); touch(p); } }
    for (const p of made) if (getPage(p)) removePage(p);
    PREF.set(CATCHUP_CAPTURED, wasCaptured);
    CU_RUN = null;
    render();
    return true;
  };
  pushUndo({run: back});
  if (rows.some(r => r.kind === "done" || r.choice === "got")) closeDoneToast();
  if (lines.length) cuRunStart(day, lines);
  else render();
  const say = (k, one, many) => k ? k + " " + (k === 1 ? one : many) : "";
  const what = [say(count.settled, "waiting-for settled", "waiting-fors settled"), say(count.done, "done", "done"),
    say(count.dates, "new date", "new dates"), say(count.waits, "new waiting-for", "new waiting-fors"), say(count.notes, "note", "notes"),
    say(count.fresh, "new line to sort", "new lines to sort"), say(count.wrong, "left out next time", "left out next time")].filter(Boolean);
  notify((what.length ? what.join(", ") : "The answers are saved") + ".", "info", {label: "Undo", run: back});
  // Its What's new animation, offered the first time.
  newsFirstUse(CU_NEWS, "New: the catch-up settles what you wait for.");
  return rows.length;
}
