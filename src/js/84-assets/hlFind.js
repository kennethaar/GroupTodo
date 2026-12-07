/* Where a quote is in a page's text (#547): {start, end} in the text, or
   null. Spaces, line breaks and case do not count, since a PDF breaks its
   lines where it likes. Where the quote is more than once, the place whose
   text before and after matches most wins. GroupToDo-PdfRead.html carries a
   copy (docs/build-pdf-text.mjs), so this uses nothing else of the app. */
function hlFind(text, quote, before, after) {
  const low = c => c.toLowerCase()[0];
  const key = s => [...String(s || "")].filter(c => !/\s/.test(c)).map(low).join("");
  const raw = String(text || ""), at = [];
  let k = "";
  for (let i = 0; i < raw.length; i++) if (!/\s/.test(raw[i])) { k += low(raw[i]); at.push(i); }
  const q = key(quote), b = key(before), a = key(after);
  if (!q) return null;
  let best = null, score = -1;
  for (let i = k.indexOf(q); i >= 0; i = k.indexOf(q, i + 1)) {
    const e = i + q.length;
    let s = 0, t = 0;
    while (s < b.length && i - 1 - s >= 0 && k[i - 1 - s] === b[b.length - 1 - s]) s++;
    while (t < a.length && e + t < k.length && k[e + t] === a[t]) t++;
    if (s + t > score) { score = s + t; best = {start: at[i], end: at[e - 1] + 1}; }
  }
  return best;
}
