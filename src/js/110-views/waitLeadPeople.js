/* Review actions (#557): a to do of yours that starts with a person is
   theirs, so it waits on them before the cards are dealt. One toast, one
   Undo; a line put back stays a to do. */
function waitLeadPeople() {
  const hits = actDeck().filter(r => r.state === "TODO" && !LEAD_WAIT_KEPT.has(r.block.id) && leadPerson(r.block.title));
  if (!hits.length) return;
  const set = st => { for (const r of hits) inS(r, () => { r.block.state = st; touch(r.path); }); clearMemo(); };
  set("WAIT");
  const one = hits.length === 1 ? leadPerson(hits[0].block.title).name : null;
  notify(one ? "Waiting for " + one + ": the to do starts with their name." : hits.length + " to dos start with a person: now waiting for them.", "info",
    {label: "Undo", run: () => { for (const r of hits) LEAD_WAIT_KEPT.add(r.block.id); set("TODO"); render(); }});
}
