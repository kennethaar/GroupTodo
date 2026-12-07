/* What the PDF tab says (#547): it is ready; where it found each highlight
   and which it could not; and text marked as a note or a to do. */
function pdfReadHear(e) {
  if (!PDF_READ.w || e.source !== PDF_READ.w) return;
  const m = e.data || {}, c = PDF_READ.ctx;
  if (m.gtdPdf === "ready") {
    PDF_READ.ready = true; PDF_READ.shown = "";
    clearTimeout(PDF_READ.wait);
    pdfReadSend();
  } else if (m.gtdPdf === "where") {
    for (const [id, page] of Object.entries(m.at || {})) { PDF_HL_AT.set(id, page); PDF_HL_MISS.delete(id); }
    for (const id of m.miss || []) { PDF_HL_AT.delete(id); PDF_HL_MISS.add(id); }
    render();
  } else if (m.gtdPdf === "mark" && c) {
    const hit = inSpace(c.space, () => findBlock(c.id));
    if (!hit) { notify("The line with this PDF is gone, so the highlight has nowhere to go.", "warn"); return; }
    pdfMarkAdd(c.space, hit.path, hit.block, c.asset, m);
    render();
    pdfReadSend();
  }
}
