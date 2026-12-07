/* Text marked in the PDF tab, as a line under the PDF's line (#547): the
   quote, a note or a to do, and your own words, if any, as a line under it. */
function pdfMarkAdd(space, path, pdfB, asset, m) {
  return inSpace(space, () => {
    const one = s => String(s || "").replace(/\s+/g, " ").trim();
    const kid = stampAuthor(newBlock({state: m.kind === "task" ? "TODO" : null, title: one(m.quote),
      props: {hl: hlWrite({file: asset, page: m.page, before: m.before, after: m.after, box: m.box})}}));
    if (one(m.words)) kid.children.push(stampAuthor(newBlock({title: one(m.words)})));
    (pdfB.children || (pdfB.children = [])).push(kid);
    pdfB.collapsed = false;
    touch(path);
    if (kid.state) noteTodoTouched();
    return kid;
  });
}
