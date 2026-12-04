/* The words of a query that a text has (#545): a close match is told by how
   many, and its line marks them. */
function searchFound(terms, text) {
  const lower = String(text || "").toLowerCase();
  const words = searchWords(lower);
  return terms.filter(w => wordScore(w, lower, words));
}
