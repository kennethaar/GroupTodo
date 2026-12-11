function contextList() {
  const map = new Map();
  for (const path of allPages(p => p.startsWith(DIRS.contexts + "/"))) {
    const name = path.slice(DIRS.contexts.length + 1).replace(/\.md$/i, "");
    const key = name.toLowerCase();
    if (!map.has(key)) map.set(key, name);
  }
  for (const a of leafActions()) {
    if (!a.context) continue;
    const key = a.context.toLowerCase();
    if (!map.has(key)) map.set(key, a.context);
  }
  for (const key of Array.from(map.keys())) {
    const m = /^(.*) \(\d+\)$/.exec(key);
    if (m && (map.has(m[1]) || Array.from(map.keys()).some(k => k.startsWith(m[1] + "/")))) map.delete(key);
  }
  return Array.from(map.values()).sort();
}
