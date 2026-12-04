/* A few words of a file around the first word a search found in it (#546). */
function searchExcerpt(text, terms) {
  const ws = [...String(text || "").matchAll(/[\p{L}\p{N}]+/gu)];
  const i = ws.findIndex(m => searchFound(terms, m[0]).length);
  if (i < 0) return "";
  const from = Math.max(0, i - 5), to = Math.min(ws.length, i + 10);
  const end = to < ws.length ? ws[to].index : text.length;
  return (from ? "…" : "") + text.slice(ws[from].index, end).replace(/\s+/g, " ").trim() + (to < ws.length ? "…" : "");
}
