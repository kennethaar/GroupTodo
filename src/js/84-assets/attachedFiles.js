/* The files in assets/ a line links to, with the name the line shows for
   each (#546), so a search hit can say which file the words are in. */
function attachedFiles(b) {
  const out = [];
  for (const text of [b && b.title, ...((b && b.body) || [])])
    for (const m of String(text || "").matchAll(/!?\[([^\]]*)\]\((assets\/[^)\s]+)\)/gi))
      if (!out.some(f => f.path === m[2])) out.push({path: m[2], name: m[1] || m[2].split("/").pop()});
  return out;
}
