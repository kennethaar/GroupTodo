/* A highlight's line keeps where its quote came from (#547):
     hl:: assets/terms.pdf p4 | text before | text after | x,y,w,h
   The box is a share of the page's width and height. null: not a highlight. */
function hlParse(b) {
  const v = blockProp(b, "hl");
  if (!v) return null;
  const [head, before = "", after = "", box = ""] = String(v).split("|").map(s => s.trim());
  const m = /^(.*\S)\s+p(\d+)$/.exec(head);
  if (!m) return null;
  const nums = box ? box.split(",").map(Number) : [];
  return {file: m[1], page: +m[2], before, after, box: nums.length === 4 && nums.every(Number.isFinite) ? nums : null};
}
