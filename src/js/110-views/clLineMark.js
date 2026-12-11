// A line's mark in clarified_lines::, from its words, as clKey reads them (#95).
function clLineMark(b) {
  return calHash(plainTitle(b.title || ""));
}
