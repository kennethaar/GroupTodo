/* The widget files under the names they have in the folder: @computer.md there
   stays that, whatever the context's page is called, since a phone and Windows
   take the two for one file. extra: what is there besides for the same
   context, to be taken away: the other spelling, the numbered copies a phone
   made, and a sync app's conflict copies (#474). */
function widgetsAsNamed({files, ids}, names) {
  const there = new Set(names), byLow = new Map(), out = {files: new Map(), ids: {}, extra: []};
  for (const n of names) if (!byLow.has(n.toLowerCase())) byLow.set(n.toLowerCase(), n);
  for (const [file, text] of files) {
    const name = there.has(file) ? file : byLow.get(file.toLowerCase()) || file;
    out.files.set(name, text);
    out.ids[name] = ids[file];
  }
  const kept = new Set([...out.files.keys()].map(f => f.toLowerCase()));
  for (const n of names) {
    const of = syncCopyOf(n) || n.replace(/ \(\d+\)(\.md)$/i, "$1");
    if (out.files.has(n) || !kept.has(of.toLowerCase())) continue;
    if (of === n || !kept.has(n.toLowerCase())) out.extra.push(n);
  }
  return out;
}
