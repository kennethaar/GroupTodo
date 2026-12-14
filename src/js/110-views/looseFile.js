function looseFile(a, to) {
  if (!inSpace(a.space, () => refileBlock(a.path, a.block, to))) return;
  LOOSE.filed++; LOOSE.q = "";
}
