/* Search › Read them (#546): the PDFs not read yet go to
   GroupToDo-PdfText.html, in a tab of its own opened by this click, one at a
   time; their words come back and are kept beside each file, and the tab
   closes itself. pdf.js runs only there, apart from the vault. */
function readPdfsInTab() {
  const jobs = [...ATTACH_PDF_WAIT.entries()];
  if (!jobs.length) return;
  const w = window.open(PDF_TEXT_PAGE, "_blank");
  if (!w) { notify("Allow pop-ups for this page to read the PDFs.", "warn"); return; }
  let started = false, i = 0, read = 0;
  const quit = () => { removeEventListener("message", hear); clearTimeout(wait); };
  // Not beside this page: the tab shows the browser's own "not found", and this says what to do.
  const wait = setTimeout(() => {
    if (!started) { quit(); notify(`Put ${PDF_TEXT_PAGE_NAME} next to this page to search PDFs.`, "warn"); }
  }, 20000);
  const next = async () => {
    while (i < jobs.length) {
      const [, {backend, asset}] = jobs[i];
      const blob = await backend.getAsset(asset).catch(() => null);
      if (blob) {
        const data = await blob.arrayBuffer();
        w.postMessage({gtdPdf: "file", i, n: jobs.length, name: asset.split("/").pop(), data}, "*", [data]);
        return;
      }
      ATTACH_PDF_WAIT.delete(jobs[i][0]);   // the file is gone: nothing to read
      i++;
    }
    quit();
    w.postMessage({gtdPdf: "done", n: read}, "*");
    if (state.view === "search") render();
  };
  const hear = async e => {
    if (e.source !== w) return;
    const m = e.data || {};
    if (m.gtdPdf === "ready" && !started) { started = true; clearTimeout(wait); next(); }
    else if (m.gtdPdf === "text" && m.i === i) {
      const [key, {space, backend, asset}] = jobs[i];
      const text = String(m.text || "").slice(0, ATTACH_TEXT_MAX);
      ATTACH_TEXT.set(key, text);
      ATTACH_PDF_WAIT.delete(key);
      read++;
      try { await backend.putAsset(attachTextPath(asset), new Blob([text], {type: "text/plain"})); }
      catch (_) { /* read for this session; written next time */ }
      i++;
      next();
    }
  };
  addEventListener("message", hear);
}
