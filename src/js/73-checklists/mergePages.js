function mergePages(sourcePath, targetPath) {
  const src = getPage(sourcePath), tgt = getPage(targetPath);
  if (!src || !tgt || targetLoading(targetPath)) return;
  trackSave("Merging " + pageTitle(sourcePath) + " into " + pageTitle(targetPath), sourcePath);
  tgt.blocks.push(...src.blocks);
  touch(targetPath);
  removePage(sourcePath);
  removeOnceSaved(LOADED.get(V.space), sourcePath, targetPath);
  notify("Merged " + baseName(sourcePath) + " into " + baseName(targetPath));
}
