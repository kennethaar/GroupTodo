// The hl:: value hlParse reads (#547). A | or a line break in the text around would split it.
function hlWrite({file, page, before, after, box}) {
  const clean = s => String(s || "").replace(/[|\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  return [file + " p" + page, clean(before), clean(after), (box || []).map(n => +(+n).toFixed(4)).join(",")].join(" | ");
}
