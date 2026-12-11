/* The weekly review list as its routine puts it on a day page (#508): its
   parts bare, CLEAR with its steps under it, and no line naming the list. A
   part is known by its title with one of its steps under it: of your own
   list, the built-in one, or the one before #508. */
function isReviewListCopy(b) {
  const parts = memo("reviewListTitles\u0000" + (V.space || ""), () => {
    const m = new Map(), low = t => trim(t || "").toLowerCase();
    const lists = [ownReviewList() ? getPage(REVIEW_LIST_PATH)?.blocks || [] : [],
      reviewListBlocks(REVIEW_STEPS), reviewListBlocks(PREV_REVIEW_STEPS)];
    for (const blocks of lists) for (const s of blocks) {
      if (!low(s.title)) continue;
      const steps = m.get(low(s.title)) || new Set();
      for (const c of s.children || []) if (low(c.title)) steps.add(low(c.title));
      m.set(low(s.title), steps);
    }
    return m;
  });
  const steps = parts.get(trim(b.title || "").toLowerCase());
  return !!steps && (b.children || []).some(c => steps.has(trim(c.title || "").toLowerCase()));
}
