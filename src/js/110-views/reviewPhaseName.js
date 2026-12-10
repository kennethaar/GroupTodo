/* A section of the steps list by David Allen's word for it (Get clear, Get
   current, Get creative), or by its own title; untitled, "Steps". */
function reviewPhaseName(g) {
  const p = REVIEW_PHASES.find(([k]) => new RegExp("\\b" + k + "\\b", "i").test(g.title || ""));
  return p ? p[1] : g.title || "Steps";
}
