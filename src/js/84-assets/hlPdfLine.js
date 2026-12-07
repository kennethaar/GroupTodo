// The line that holds a highlight's PDF: the nearest one above it, else any on its page (#547).
function hlPdfLine(path, b, asset) {
  const page = getPage(path);
  if (!page) return null;
  const holds = x => [x.title, ...(x.body || [])].flatMap(pdfLinksIn).some(p => p.path === asset);
  let near = null, any = null;
  const walk = (list, up) => { for (const x of list) {
    if (x === b) { near = up; return true; }
    const top = holds(x) ? x : up;
    if (!any && holds(x)) any = x;
    if (walk(x.children || [], top)) return true;
  } return false; };
  walk(page.blocks || [], null);
  return near || any;
}
