/* The line a Catch up reference means (#516 follow-up): the block it was
   made from while that is still on its page, else the line on that page with
   the same words, as after a reload. null when it is gone. */
function catchUpFind(ref) {
  if (!ref || !ref.title) return null;
  const page = getPage(ref.path);
  if (!page) return null;
  let same = null, found = false;
  walkBlocks(page.blocks || [], b => {
    if (b === ref.block) found = true;
    else if (!same && b.state && plainTitle(b.title) === ref.title) same = b;
  });
  return found ? ref.block : same;
}
