/* The line menu's Copy with lines below (#274): each line as Copy text gives
   it -- state and words, no #tags or properties -- as a "- " bullet, two
   spaces deeper per level, so it pastes as the same outline anywhere. An
   open note box goes under its bullet, indented with it. */
function plainTreeText(block, level = 0) {
  const pad = "  ".repeat(level);
  const [head, ...box] = plainLineText(block).split("\n");
  const out = [pad + "- " + head, ...box.map(l => l === "" ? "" : pad + "  " + l)];
  for (const c of block.children || []) out.push(plainTreeText(c, level + 1));
  return out.join("\n");
}
