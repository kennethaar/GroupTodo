/* Where a file's words are kept (#546): assets/x.pdf -> assets/.text/x.pdf.txt. */
function attachTextPath(asset) {
  return ASSET_DIR + "/.text/" + String(asset).slice(ASSET_DIR.length + 1) + ".txt";
}
