/* Start my own list: straight to the Journal, the cursor in its first line,
   with Getting started at the foot of the sidebar. No area name and no folder:
   the folder is asked after a few lines (gsFolderBar). importing: Bring notes
   from another app, which starts the same way and opens the import on top. */
async function startOwnList({importing = false} = {}) {
  const here = await finishOnboarding();
  if (!here?.joined) PREF.set("folder.ask", "1");
  go("today");
  if (importing) { openImport(); return; }
  requestAnimationFrame(() => {
    const line = $("#content .newline");
    if (line) line.click(); else focusCapture();
  });
}
