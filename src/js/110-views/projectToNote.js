/* A project that turns out to be only notes becomes a note (#558): the page
   moves to Notes and stops being a project, so no review asks about it again.
   Its lines stay as they are. Undo puts it back where it was, its values as
   they were, so the review asks it next again. */
function projectToNote(path) {
  const page = getPage(path);
  if (!page) return;
  const space = V.space, title = pageTitle(path), was = {...page.props};
  const dest = freePageName(DIRS.zettel, baseName(path), "Note").path;
  if (!moveFile(path, dest)) return;
  const note = getPage(dest);
  if (note) { delete note.props.status; touch(dest); }
  clearMemo(); render();
  notify("“" + title + "” is a note now.", "info", {label: "Undo", run: () => inSpace(space, () => {
    if (!V.pages.has(dest) || V.pages.has(path)) {
      notify("“" + title + "” has been moved or changed since, so it was left as it is.", "warn");
      return;
    }
    moveFile(dest, path);
    const back = getPage(path);
    if (back) { back.props = {...was}; touch(path); }
    clearMemo(); render();
  })});
}
