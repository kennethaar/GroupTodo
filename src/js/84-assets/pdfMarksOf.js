// The highlights under a PDF's line, as the PDF tab draws them (#547).
function pdfMarksOf(pdfB, asset) {
  const out = [];
  walkBlocks(pdfB.children || [], b => {
    const hl = hlParse(b);
    if (!hl || hl.file !== asset) return;
    out.push({id: b.id, page: hl.page, quote: b.title, before: hl.before, after: hl.after, box: hl.box,
      kind: !b.state ? "note" : OPEN_STATES[b.state] ? "task" : "done"});
  });
  return out;
}
