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
  return Array.from(map.values()).sort();
}
