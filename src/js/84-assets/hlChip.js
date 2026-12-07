/* A highlight's page as a chip (#547). It opens the PDF tab at the quote and
   flashes it. A quote the tab could not find says so, rather than point at
   the wrong place. */
function hlChip(b, hl, path, readonly) {
  const miss = PDF_HL_MISS.has(b.id), pg = PDF_HL_AT.get(b.id) || hl.page;
  const words = "p. " + pg + (miss ? " · not found" : "");
  const tip = miss ? "This quote is no longer in the PDF. Open the PDF" : "Show it in the PDF, page " + pg;
  if (!path || readonly) return el("span", {class: "chip hl" + (miss ? " miss" : ""), title: tip}, words);
  const space = V.space;
  return el("button", {type: "button", class: "chip hl" + (miss ? " miss" : ""), title: tip, "aria-label": tip,
    onclick: e => {
      e.stopPropagation();
      const pdfB = inSpace(space, () => hlPdfLine(path, b, hl.file));
      if (!pdfB) { notify("The line with this PDF is not on this page any more.", "warn"); return; }
      openPdfRead(space, path, pdfB, hl.file, b.id);
    }}, words);
}
