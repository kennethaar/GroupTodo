/* What the PDF tab shows (#547): the file once, then its highlights each
   time they change, and the one to go to. */
async function pdfReadSend() {
  const c = PDF_READ.ctx, w = PDF_READ.w;
  if (!c || !w || w.closed) return;
  const hit = inSpace(c.space, () => findBlock(c.id));
  if (!hit) return;
  const marks = pdfMarksOf(hit.block, c.asset), goto = c.goto;
  c.goto = "";
  const key = c.space + "|" + c.asset;
  if (PDF_READ.shown === key) { w.postMessage({gtdPdf: "marks", marks, goto}, "*"); return; }
  // From the vault itself: a page opened from a file may not fetch its own blob: links.
  const be = c.space && c.space !== V.space ? LOADED.get(c.space)?.backend : V.backend;
  let plain = c.asset;
  try { plain = decodeURIComponent(c.asset); } catch (_) { /* written as is */ }
  const blob = be && ((await be.getAsset(c.asset).catch(() => null)) || (plain !== c.asset && await be.getAsset(plain).catch(() => null)));
  const data = blob ? await blob.arrayBuffer() : null;
  if (!data) { notify("Attachment is missing: " + c.asset, "warn"); return; }
  PDF_READ.shown = key;
  w.postMessage({gtdPdf: "open", name: c.asset.split("/").pop(), data, marks, goto}, "*", [data]);
}
