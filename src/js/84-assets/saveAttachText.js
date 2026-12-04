/* Reads a file's words and keeps them beside it (#546). Quiet: a file that
   cannot be read is attached all the same, and only not searched. True once
   its words are in. */
async function saveAttachText(asset, blob, backend = V.backend, space = V.space) {
  if (!ATTACH_TEXT_RE.test(asset) || !backend || typeof backend.putAsset !== "function") return false;
  const text = await readAttachText(blob, asset);
  if (text == null) return false;
  ATTACH_TEXT.set((space || "") + "|" + asset, text);
  try { await backend.putAsset(attachTextPath(asset), new Blob([text], {type: "text/plain"})); }
  catch (_) { /* read for this session; written next time */ }
  return true;
}
