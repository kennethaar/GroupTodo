/* Reads in the words of every file the open areas' lines link to (#546):
   from the text kept beside it, or, for a file attached before there was any,
   from the file itself, once. One run at a time; Search draws again when it
   has found more. */
function attachTextLoad() {
  if (ATTACH_TEXT_RUN) return ATTACH_TEXT_RUN;
  ATTACH_TEXT_RUN = (async () => {
    const names = visibleSpaces();
    const areas = names.length > 1 ? names.filter(n => LOADED.has(n)) : [V.space];
    const jobs = [];
    let more = false;
    for (const n of areas) inSpace(n, () => {
      const seen = new Set(), pre = (V.space || "") + "|";
      for (const [, page] of V.pages) walkBlocks(page.blocks, b => {
        for (const a of assetPathsOf(b)) if (ATTACH_TEXT_RE.test(a)) seen.add(a);
      });
      // A PDF no line links to any more is not waiting to be read.
      for (const key of [...ATTACH_PDF_WAIT.keys()])
        if (key.startsWith(pre) && !seen.has(key.slice(pre.length))) more = ATTACH_PDF_WAIT.delete(key);
      for (const a of seen) if (!ATTACH_TEXT.has(pre + a) && !ATTACH_PDF_WAIT.has(pre + a)) jobs.push([V.space, V.backend, a]);
    });
    for (const [space, be, a] of jobs) {
      const key = (space || "") + "|" + a;
      try {
        const kept = await be.getAsset(attachTextPath(a));
        if (kept) { ATTACH_TEXT.set(key, await kept.text()); more = ATTACH_PDF_WAIT.delete(key) || true; continue; }
        // A PDF waits for Search › Read them; the file is not fetched for nothing.
        if (/\.pdf$/i.test(a)) { if (!ATTACH_PDF_WAIT.has(key)) { ATTACH_PDF_WAIT.set(key, {space, backend: be, asset: a}); more = true; } continue; }
        const file = await be.getAsset(a);
        if (file && await saveAttachText(a, file, be, space)) more = true;
      } catch (_) { /* this one later */ }
    }
    if (more && state.view === "search") render();
  })().finally(() => { ATTACH_TEXT_RUN = null; });
  return ATTACH_TEXT_RUN;
}
