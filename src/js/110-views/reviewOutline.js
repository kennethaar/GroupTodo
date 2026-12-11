// A page's lines as "depth|words", to tell a list written out unchanged from one somebody edited.
function reviewOutline(blocks, depth = 0) {
  return (blocks || []).filter(b => trim(b.title || "")).flatMap(b => [depth + "|" + trim(b.title), ...reviewOutline(b.children, depth + 1)]);
}
