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
        const own = [b.title, ...(b.body || [])].join(" ");
        /* The words of the files on the line count as the line's own (#546).
           When the line alone does not have them all, the hit says which
           file has the most of them. */
        const files = attachedFiles(b).map(f => ({...f, text: ATTACH_TEXT.get((V.space || "") + "|" + f.path)}))
          .filter(f => f.text);
        const text = files.length ? own + "\n" + files.map(f => f.text).join("\n") : own;
        const inFile = got => {
          if (!files.length || searchFound(got, own).length === got.length) return null;
          return files.map(f => ({f, n: searchFound(got, f.text).length})).sort((x, y) => y.n - x.n)[0].f;
        };
        const s = searchScore(terms, phrase, text);
        if (s) found.push({path, block: b, kind, todo: !!b.state, archived, found: terms, file: inFile(terms),
                           score: s + (OPEN_STATES[b.state] ? 1 : 0)});
        else {
          const n = found.length;
          close(text, {path, block: b, kind, todo: !!b.state, archived});
          if (found.length > n) found[n].file = inFile(found[n].found);
        }
      });
    }
    return found;
  });
  return hits.sort((a, b) => (!!a.close - !!b.close) || (a.archived - b.archived) || (b.score - a.score));
}
