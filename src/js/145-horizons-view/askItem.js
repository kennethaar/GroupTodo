/* One line as the mail needs it, with a durable id on the line, so their
   answer can find its way home even after the file has been re-read and every
   in-memory id regenerated. */
function askItem(a, {project = "", context = [], ask = ""}) {
  return inSpace(a.space, () => ({
    key: [a.space || "", a.path, ensureBlockId(a.path, a.block)].join("\u0001"),
    title: a.title, q: !!a.mention, project, ask,
    context: context.map(({depth, text}) => ({depth, text})),
    // How long it has been open, said in the mail's language.
    days: a.mention ? null : a.age != null && a.age > 0 ? a.age : null,
  }));
}
