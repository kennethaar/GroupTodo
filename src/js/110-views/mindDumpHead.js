/* Today's Mind dump bullet (#508), or null. make: put it on today's Journal
   page when there is none, the page too if it is not there yet. */
function mindDumpHead(make) {
  const path = make ? ensureJournal(todayISO()) : journalPath(todayISO()), page = getPage(path);
  if (!page) return null;
  let head = (page.blocks || []).find(b => !b.state && plainTitle(b.title || "") === MIND_DUMP);
  if (!head && make) { head = stampAuthor(newBlock({title: MIND_DUMP, props: {}})); page.blocks.push(head); }
  if (head) head.children = head.children || [];
  return head ? {path, head} : null;
}
