/* A file or folder whose name starts with a dot is a hidden one: it is never
   listed, so a page saved under such a name was gone at the next load (#570). */
const noHidden = path => path.replace(/(^|\/)\.+/g, "$1-");
function slugify(title) {
  const s = noHidden(trim(title || "Untitled")
    .replace(/[\u0000-\u001f/\\:*?"<>|]/g, "-")
    .replace(/\s+/g, " "));
  return s === "" ? "Untitled" : s;
}
