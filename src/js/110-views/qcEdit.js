// New words for the line Quick is asking about; it is still asked (#523).
function qcEdit(path, b, text) {
  CL.editing = null;
  const t = trim(text || "");
  // A known name typed in full is linked, as on the line itself.
  if (t && t !== b.title) { b.title = linkKnownNames(t, b.title); createLinkedPages(b.title); touch(path); }
  render();
}
