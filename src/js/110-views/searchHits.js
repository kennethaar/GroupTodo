/* Everything the vault has that matches, with enough on each hit to filter it
   afterwards without walking the pages a second time. Best first. A line with
   at least half the words, but not all, is a close match (#545): it comes after
   every full match, the most words first, so a search is never a dead end. */
function searchHits(q) {
  const phrase = String(q).toLowerCase();
  // Nothing but symbols -- "::", "#" -- has no words to rank; match it as typed.
  const terms = searchWords(q);
  if (!terms.length) return acrossSpaces(() => {
    const found = [];
    for (const [path, page] of V.pages) walkBlocks(page.blocks, b => {
      if ([b.title, ...(b.body || [])].join(" ").toLowerCase().includes(phrase))
        found.push({path, block: b, kind: pageKind(path), todo: !!b.state, archived: isArchived(path), score: 1});
    });
    return found;
  }).sort((a, b) => a.archived - b.archived);
  const hits = acrossSpaces(() => {
    const found = [];
    for (const [path, page] of V.pages) {
      const kind = pageKind(path);
      const archived = isArchived(path);
      const close = (text, hit) => {
        if (terms.length < 2) return;
        const got = searchFound(terms, text);
        if (got.length >= Math.ceil(terms.length / 2)) found.push({...hit, close: true, found: got, score: got.length});
      };
      const title = pageTitle(path);
      const named = searchScore(terms, phrase, title);
      if (named) found.push({path, block: null, kind, archived, score: named * 2, found: terms});
      else close(title, {path, block: null, kind, archived});
      walkBlocks(page.blocks, b => {
        const text = [b.title, ...(b.body || [])].join(" ");
        const s = searchScore(terms, phrase, text);
        if (s) found.push({path, block: b, kind, todo: !!b.state, archived, found: terms,
                           score: s + (OPEN_STATES[b.state] ? 1 : 0)});
        else close(text, {path, block: b, kind, todo: !!b.state, archived});
      });
    }
    return found;
  });
  return hits.sort((a, b) => (!!a.close - !!b.close) || (a.archived - b.archived) || (b.score - a.score));
}
