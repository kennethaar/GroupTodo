/* A Weekly review page that is still word for word a list the app once
   started with: the five first lines, or the built-in list before #508
   written out unchanged. It is read as the built-in list, so it follows the
   app; a list somebody changed is theirs (P7). */
function isOldStarterList(page) {
  const lines = (page?.blocks || []).filter(b => trim(b.title || ""));
  if (lines.length === OLD_STARTER_STEPS.length && lines.every((b, i) => trim(b.title) === OLD_STARTER_STEPS[i] &&
    !(b.children || []).some(k => trim(k.title || "")))) return true;
  const prev = reviewOutline(reviewListBlocks(PREV_REVIEW_STEPS)), own = reviewOutline(page?.blocks);
  return own.length === prev.length && own.every((l, i) => l === prev[i]);
}
