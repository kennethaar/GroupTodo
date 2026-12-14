async function doFlush() {
  if (WIPING) return;
  let wrote = false, waiting = false;
  // Counted for the bar of a move being saved (trackSave).
  let sent = 0;
  const toSend = [...LOADED.values()].reduce((n, r) =>
    n + (r.hold || !r.backend ? 0 : r.dirty.size + r.removed.size), 0);
  /* "Saving 2 of 3 files..." while it writes: a dot that pulses says
     nothing about how much is left (#337). */
  const saving = () => { jobsSaving(sent, toSend); if (sent < toSend || !sent) setSync("sync",
    toSend > 1 ? "Saving " + Math.min(sent + 1, toSend) + " of " + toSend + " files..." : "Saving..."); };
  if (toSend) jobsSaving(0, toSend);
  for (const rec of Array.from(LOADED.values())) {
    if (rec.hold) continue;          // its folder looks emptied: see looksEmptied()
    if (!rec.backend || (!rec.dirty.size && !rec.removed.size)) continue;
    let dirty = Array.from(rec.dirty); rec.dirty.clear();
    let gone  = Array.from(rec.removed); rec.removed.clear();
    // A read of this area under way may have listed the files before these went.
    for (const edited of rec.readers || []) for (const p of [...dirty, ...gone]) edited.add(p);
    // A page still loading is an empty stand-in, and must not overwrite its file.
    const kept = rec.kept || (rec.kept = new Set());      // not written, and not to be: see notSaved()
    if (rec.stubs) {
      for (const p of dirty) if (stillLoading(rec, p)) kept.add(p);
      dirty = dirty.filter(p => !stillLoading(rec, p));
      gone  = gone.filter(p => !stillLoading(rec, p));
      if (!dirty.length && !gone.length) continue;
    }
    /* Before the folder is listed only the day pages are known: a page made
       then may be a file not seen yet, and waits for the listing (#181). */
    if (rec.dayOnly) {
      const early = p => isJournalPath(p) || p === SETTINGS_PATH;
      for (const p of dirty) if (!early(p)) rec.dirty.add(p);
      for (const p of gone) if (!early(p)) rec.removed.add(p);
      dirty = dirty.filter(early); gone = gone.filter(early);
      if (!dirty.length && !gone.length) continue;
    }
    wrote = true;
    V.syncing = true;
    saving();
    const merged = [], held = [], put = [];
    // The mirror goes first: after this line the work cannot be lost, whatever
    // the real backend does next.
    await writeMirror(rec, dirty);
    await markUnconfirmed(rec, dirty);
    await removeMirror(rec, gone);
    try {
      /* A name the folder will not take ("Name is not allowed") is not an
         outage: every retry fails the same way, and it used to stop the files
         after it from going up too. So it is said once, by name, and the rest
         carry on. The page stays in the mirror on this device. */
      /* A move that changes only the case of a name, O/ to o/ (#434), is one
         file on a disk that ignores case, as on Windows and Android. Removed
         after the write, the old file took the new one with it. So it goes
         first, with the folder it leaves empty, and o/ is made afresh. The
         page is in the mirror already, above. */
      const twins = gone.filter(p => dirty.some(q => q !== p && q.toLowerCase() === p.toLowerCase()));
      for (const p of twins) {
        try { await rec.backend.remove(p); rec.base?.delete(p); }
        catch (e) { if (!/NotFound/i.test((e && (e.name + " " + e.message)) || "")) { twins.forEach(t => rec.removed.add(t)); throw e; } }
        try { await rec.backend.pruneFolderOf?.(p); } catch (_) {}
        sent++; saving();
      }
      gone = gone.filter(p => !twins.includes(p));
      for (const p of dirty) {
        const page = rec.pages.get(p);
        if (!page) continue;
        /* In the folder, but it would not open: what is here is not its
           contents, and writing it would put a stranger over the file (#188). */
        if (rec.backend.unread?.has(p)) {
          if (!(rec.unreadSaid || (rec.unreadSaid = new Set())).has(p)) {
            rec.unreadSaid.add(p);
            notify("\"" + p.split("/").pop() + "\" is in the folder but would not open, so it is left as it is. " +
                   "Vault & sync \u2192 More \u2192 Check the folder reads it again.", "warn");
          }
          kept.add(p);
          continue;
        }
        /* Each page is let go of as soon as the folder has it: a save of many
           files cut off half way goes on with what is left, not all again (#340). */
        try {
          if (await writePageChecked(rec, p, page, merged)) { put.push(p); kept.delete(p); await confirmMirror(rec, [p]); }
          else held.push(p);
        }
        catch (e) {
          if (!(e instanceof TypeError) || !/name is not allowed/i.test(e.message || "")) throw e;
          kept.add(p);
          rec.badNames = rec.badNames || new Set();
          if (!rec.badNames.has(p)) {
            rec.badNames.add(p);
            notify("\"" + p.split("/").pop() + "\" (in " + (p.split("/").slice(0, -1).join("/") || "the top folder") +
                   ") has a name the folder will not take, so it stays on this device only. " +
                   "Renaming it fixes it.", "warn");
          }
        }
        sent++; saving();
      }
      /* A file that will not go is not a detail: when a move's old file stays,
         the project is back on its old shelf at the next load. So a delete
         that fails is kept and tried again, and said, rather than swallowed.
         One already gone is what was wanted. */
      /* The text of a moved page, or of a conflict copy, is in another page
         now. While that one is not written its old file is the only one, so it
         stays: until the next try for a page held for a merge, for good where
         the folder will not take the page (#570). */
      const staying = gone.filter(p => { const into = rec.after?.get(p); return into && (held.includes(into) || kept.has(into)); });
      for (const p of staying) {
        if (held.includes(rec.after.get(p))) { rec.removed.add(p); continue; }
        rec.after.delete(p);
        if (!syncCopyOf(p)) inSpace(rec.name, () => dropTombstone(p));
      }
      gone = gone.filter(p => !staying.includes(p));
      const stuck = [];
      for (const p of gone) {
        try { await rec.backend.remove(p); rec.base?.delete(p); rec.after?.delete(p); }
        catch (e) { if (!/NotFound|name is not allowed/i.test((e && (e.name + " " + e.message)) || "")) stuck.push([p, e]); }
        sent++; saving();
      }
      if (stuck.length) {
        stuck.forEach(([p]) => rec.removed.add(p));
        throw new Error("could not remove " + stuck.map(([p]) => p).join(", ") + " (" + (stuck[0][1].message || stuck[0][1]) + ")");
      }
      /* Held for a merge until you stop typing: still to be written, so still
         dirty, and still in the mirror. */
      held.forEach(p => rec.dirty.add(p));
      if (held.length) waiting = true;
      /* A page gone meanwhile is let go of too. One that could not be written
         is not: the browser's copy is the only one there is (#570). */
      await confirmMirror(rec, dirty.filter(p => !held.includes(p) && !put.includes(p) && !kept.has(p)));
      tellSiblings(rec, put, gone);
      if (merged.length) { sayMerged(rec, merged); if (rec.name === V.space) render(); }
      V.error = null;
      if (rec.offline) {            // it came back; say so once and stop warning
        rec.offline = null;
        notify(spaceLabel(rec.name) + " is saving to its own storage again. " +
               "Everything written while it was away has gone up.");
      }
    } catch (e) {
      dirty.filter(p => !put.includes(p)).forEach(p => rec.dirty.add(p));
      V.error = e;
      /* Kept in this browser, not in the folder: said in so many words, with
         how many, because amber alone does not say "do not close yet" (#337). */
      const left = [...LOADED.values()].reduce((n, r) => n + (r.backend ? r.dirty.size + r.removed.size : 0), 0);
      setSync("warn", "NOT on disk - " + left + (left === 1 ? " file" : " files") + " kept in this browser until the " +
              (rec.backend.kind === "http" ? "server" : "folder") + " is back");
      reportStorageTrouble(rec, e);
      V.syncing = false;
      jobsSaved("Done here, and kept on this device - the files go up when the folder is back.", "warn");
      retryFlush();                 // a sleeping box must not need a keystroke
      return;
    }
  }
  V.syncing = false;
  if (![...LOADED.values()].some(r => !r.hold && (r.dirty.size || r.removed.size))) jobsSaved("Saved.");
  if (heldRecords().length) setSync("warn", "not saving - folder looks empty");
  else if (V.backend) setSync("ok", V.backend.label);
  if (wrote) Spaces.writeSummary().catch(() => {});
  if (wrote) scheduleWidgets();        // the widgets follow the pages (#474)
  for (const rec of LOADED.values())
    if (!rec.hold && (rec.dirty.size || rec.removed.size)) { scheduleFlush(); break; }
  // A page waiting for a merge is looked at again in a while, not every 450 ms.
  if (waiting) { clearTimeout(flushTimer); flushTimer = setTimeout(flush, 2000); }
}
