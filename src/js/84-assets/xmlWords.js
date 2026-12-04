/* The words of an office XML part (#546): a paragraph, cell or line break
   ends a line, a tab is a space, the tags go and the entities are read. */
function xmlWords(xml) {
  const ent = {lt: "<", gt: ">", quot: '"', apos: "'", amp: "&"};
  return String(xml || "")
    .replace(/<(w:tab|text:tab|text:s)\b[^>]*\/>/g, " ")
    .replace(/<\/(w:p|text:p|text:h|a:p|si|row|table:table-row)>|<(w:br|w:cr|text:line-break|a:br)\b[^>]*\/?>/g, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] !== "#" ? (ent[e] ?? m)
      : String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)))
    .replace(/[ \t]+\n/g, "\n").replace(/\n{2,}/g, "\n").trim();
}
