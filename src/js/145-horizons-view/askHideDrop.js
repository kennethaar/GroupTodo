/* A name off Hidden names again. */
function askHideDrop(name) {
  const page = getPage(ASK_HIDE_PATH);
  if (!page) return;
  page.blocks = page.blocks.filter(b => trim(plainTitle(b.title)).toLowerCase() !== name.toLowerCase());
  touch(ASK_HIDE_PATH);
}
