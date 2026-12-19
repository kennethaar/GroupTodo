/* Whether the page has this action open already: the same words, whatever the
   capitals, the full stop and the context. The AI is asked to repeat a next
   action that is there, and it is not to be added twice. */
function planHasAction(path, title) {
  const key = t => plainTitle(String(t || "").replace(/\[\[c\/[^\]]*\]\]/g, "")).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const want = key(title);
  let has = false;
  walkBlocks(getPage(path).blocks, b => { if (b.state && !/^(DONE|CANCELLED)$/.test(b.state) && key(b.title) === want) has = true; });
  return has;
}
