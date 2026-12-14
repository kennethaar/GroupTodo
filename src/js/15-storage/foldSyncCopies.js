/* Called once a read has every file in: each copy into its page, which then
   goes to be saved, and the copy to be deleted. A copy whose page is gone is
   the page now. Doing it twice changes nothing, so a copy the folder would
   not let go of yet is harmless at the next read. */
function foldSyncCopies(record) {
  const done = [];
  const copies = [...(record.copies || new Map())].sort(([a], [b]) => a.localeCompare(b));
  record.copies = new Map();
  for (const [copy, text] of copies) {
    if (looksLikeBundle(text)) continue;
    const path = syncCopyOf(copy);
    // Its page is there but would not open: folded at a read where it does (#570).
    if (record.backend?.unread?.has(path)) continue;
    const ours = record.pages.get(path);
    record.pages.set(path, ours ? mergeSyncCopy(path, ours, parsePage(text)) : parsePage(text));
    record.removed.delete(path);
    record.dirty.add(path);
    record.removed.add(copy);
    removeOnceSaved(record, copy, path);
    if (!done.includes(path)) done.push(path);
  }
  const byLow = new Map([...record.pages.keys()].map(p => [p.toLowerCase(), p]));
  for (const copy of [...record.pages.keys()].sort((a, b) => a.localeCompare(b))) {
    if (!copy.startsWith(DIRS.contexts + "/")) continue;
    if (record.stubs && record.stubs.has(copy)) continue;
    const m = /^(.*) \(\d+\)(\.md)$/i.exec(copy);
    if (!m) continue;
    const baseLow = (m[1] + m[2]).toLowerCase(), dirLow = m[1].toLowerCase() + "/";
    let target = byLow.get(baseLow);
    if (!target) {
      const child = [...record.pages.keys()].find(p => p.toLowerCase().startsWith(dirLow));
      if (child) target = child.slice(0, m[1].length) + m[2];
    }
    if (!target || target === copy || (record.stubs && record.stubs.has(target)) || record.backend?.unread?.has(target)) continue;
    const ours = record.pages.get(target), theirs = record.pages.get(copy);
    const merged = ours ? mergeSyncCopy(target, ours, theirs) : theirs;
    if (!ours || serializePage(merged) !== serializePage(ours)) {
      record.pages.set(target, merged);
      byLow.set(target.toLowerCase(), target);
      record.dirty.add(target);
    }
    record.pages.delete(copy);
    record.removed.add(copy);
    removeOnceSaved(record, copy, target);
    if (!done.includes(target)) done.push(target);
  }
  return done;
}
