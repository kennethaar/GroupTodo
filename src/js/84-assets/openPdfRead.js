/* Annotate (#547): the PDF in GroupToDo-PdfRead.html, one tab for every PDF.
   A later click, or a highlight's page chip, reuses the tab and goes to the
   quote (goto: the highlight's line id). */
function openPdfRead(space, path, pdfB, asset, goto) {
  PDF_READ.ctx = {space, path, id: pdfB.id, asset, goto: goto || ""};
  if (!PDF_READ.heard) { PDF_READ.heard = true; addEventListener("message", pdfReadHear); }
  if (PDF_READ.w && !PDF_READ.w.closed && PDF_READ.ready) {
    pdfReadSend();
    try { PDF_READ.w.focus(); } catch (_) { /* the browser keeps focus where it is */ }
    return;
  }
  const w = window.open(PDF_READ_PAGE, "gtdPdfRead");
  if (!w) { notify("Allow pop-ups for this page to annotate the PDF.", "warn"); return; }
  PDF_READ.w = w; PDF_READ.ready = false; PDF_READ.shown = "";
  clearTimeout(PDF_READ.wait);
  // Not beside this page: the tab shows the browser's own "not found", and this says what to do.
  PDF_READ.wait = setTimeout(() => {
    if (!PDF_READ.ready) notify(`Put ${PDF_READ_PAGE_NAME} next to this page to annotate PDFs.`, "warn");
  }, 20000);
}
