/* {props, pairs, hurt}: pairs is English -> translation, "" where not translated
   yet. hurt: the file was once saved as a page, with a page's fields on top
   and a task's among the lines (#232). Those are left out, and langAfterLoad
   writes the file afresh. No line of the app starts with a field. */
function langParse(text) {
  const props = {}, pairs = new Map();
  let hurt = false;
  let head = true;
  for (const raw of String(text || "").split(/\r?\n/)) {
    const line = raw.replace(/\s+$/, "");
    if (!trim(line)) continue;
    if (head) {
      const m = /^([A-Za-z][\w-]*):: ?(.*)$/.exec(line);
      if (m) {
        const k = m[1].toLowerCase();
        if (/^(title|type|created|updated|updated_by|status|template_source)$/.test(k)) hurt = true;
        else props[k] = trim(m[2]);
        continue;
      }
      head = false;
    }
    if (/^\s*(#|<!--)/.test(line)) continue;
    if (/^\s*(- # |[a-z][\w-]*::)/.test(line)) { hurt = true; continue; }
    const at = line.indexOf(" =>");
    const key = trim(at < 0 ? line : line.slice(0, at));
    if (key) pairs.set(key, at < 0 ? "" : trim(line.slice(at + 3)));
  }
  return {props, pairs, hurt};
}
