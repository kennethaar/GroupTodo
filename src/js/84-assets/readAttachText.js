/* The words of one attached file (#546). "" when it has none to read (a
   picture, a damaged file); null for a PDF, which is read in a tab of its own
   (readPdfsInTab). */
async function readAttachText(blob, name) {
  const ext = (String(name).toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || "";
  const cut = t => String(t || "").slice(0, ATTACH_TEXT_MAX);
  // Which parts of each zip hold the words, in reading order.
  const parts = {
    docx: n => /^word\/(document|footnotes|endnotes)\.xml$/.test(n),
    pptx: n => /^ppt\/(slides\/slide|notesSlides\/notesSlide)\d+\.xml$/.test(n),
    xlsx: n => n === "xl/sharedStrings.xml",
    odt: n => n === "content.xml", odp: n => n === "content.xml", ods: n => n === "content.xml",
  }[ext];
  try {
    if (/^(txt|md|markdown|csv|tsv|json|log)$/.test(ext)) return cut(await blob.text());
    if (parts) {
      const got = await unzipTexts(blob, parts);
      const num = n => +(/(\d+)\.xml$/.exec(n) || [0, 0])[1];
      const stem = n => n.replace(/\d+\.xml$/, "");
      const names = Object.keys(got).sort((a, b) =>
        (/notes/i.test(a) - /notes/i.test(b)) || stem(a).localeCompare(stem(b)) || num(a) - num(b));
      return cut(names.map(n => xmlWords(got[n])).filter(Boolean).join("\n"));
    }
    // A PDF is read in GroupToDo-PdfText.html, from Search › Read them.
    if (ext === "pdf") return null;
  } catch (_) { /* damaged or locked: nothing to search, and no use trying again */ }
  return "";
}
