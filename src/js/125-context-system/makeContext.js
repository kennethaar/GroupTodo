function makeContext(name) {
  const clean = ctxSlug(name) || slugify(name);
  const path = join(DIRS.contexts, clean + ".md");
  const existing = V.pages.has(path) ? path : allPages(p => p.toLowerCase() === path.toLowerCase())[0];
  if (existing) return existing.slice(DIRS.contexts.length + 1).replace(/\.md$/i, "");
  const fresh = !contextList().some(c => c.toLowerCase() === clean.toLowerCase());
  putPage(path, pageTemplateFor("c", clean)); syncCtxChildren(ctxParentPath(path));
  if (fresh) mergeLookalikeContext(clean);
  return clean;
}
