/* Marks the words of a hit that the query found (#545), in the text already
   drawn, so links and formatting stay as they are. A word counts as search
   counts it: the whole word, its start, or a small typo. */
function searchMark(node, terms) {
  if (!terms || !terms.length) return node;
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  for (const t of texts) {
    const parts = t.nodeValue.split(/([\p{L}\p{N}]+)/u);
    if (!parts.some((p, i) => i % 2 && searchFound(terms, p).length)) continue;
    const frag = document.createDocumentFragment();
    parts.forEach((p, i) => frag.append(i % 2 && searchFound(terms, p).length ? el("mark", {}, p) : p));
    t.replaceWith(frag);
  }
  return node;
}
