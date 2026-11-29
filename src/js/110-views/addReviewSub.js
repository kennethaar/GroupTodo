/* + Add a substep (#539): a line under the step in the Weekly review list,
   after its note. The built-in list is written out first, so it holds it.
   A step with no note gets one, or the first substep would be read as it. */
function addReviewSub(step, text) {
  text = trim(text);
  if (!text) return false;
  const path = ensureReviewList(), page = getPage(path);
  const blocks = (page.blocks || []).flatMap(b => [b, ...(b.children || [])]);
  const b = blocks.find(x => trim(x.title || "") === trim(step.title));
  if (!b) return false;
  b.children = (b.children || []).filter(k => trim(k.title || ""));
  if (!b.children.length) b.children.push(newBlock({title: "Check each one."}, false));
  b.children.push(newBlock({title: text}, false));
  touch(path);
  clearMemo();
  return true;
}
