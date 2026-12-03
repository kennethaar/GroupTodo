/* Present ▾ › Save as Impress file (.odp) or PowerPoint file (.pptx)
   (#543). `format` is "odp" or "pptx". The exporter opens in a
   tab of its own, straight from the click, since a browser lets one pop-up
   through per click. When it says it is ready, the slides are read here and
   handed to it; it writes the file and says what it saved. With "ready"
   come the fonts the file carries, so the slides are laid out in them. */
function slideExport(path, root = null, format = "odp") {
  const w = window.open(EXPORTER_PAGE + "#" + format, "_blank");
  if (!w) { notify("Allow pop-ups for this page to save the slides as a file.", "warn"); return; }
  let started = false;
  const quit = () => { removeEventListener("message", hear); clearTimeout(wait); };
  // Not next to this page: the tab shows the browser's own "not found", and this says what to do.
  const wait = setTimeout(() => { if (!started) { quit(); notify(`Put ${EXPORTER_PAGE} next to this page to save slides as a file.`, "warn"); } }, 20000);
  const hear = async e => {
    if (e.source !== w || e.data?.gtdExport !== "ready" || started) return;
    started = true;
    clearTimeout(wait);
    try {
      const deck = await slideExportDeck(path, root, (i, n) => w.postMessage({gtdExport: "progress", i, n}, "*"), e.data.fonts || {});
      w.postMessage({gtdExport: "deck", deck}, "*");
    } catch (err) {
      w.postMessage({gtdExport: "error", message: String(err && err.message || err)}, "*");
    } finally { quit(); }
  };
  addEventListener("message", hear);
}
