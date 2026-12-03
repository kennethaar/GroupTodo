/* A picture's own file (#543): from the vault for a vault picture, decoded
   for a data: one, fetched for one beside the page. The page may not fetch
   blob: links (its Content-Security-Policy), so it never does. null if none. */
async function slideExportBlob(img) {
  const path = img.dataset.asset;
  if (path) {
    let plain = path;
    try { plain = decodeURIComponent(path); } catch (_) {}
    const be = V.backend;
    return (await be?.getAsset?.(path)) || (plain !== path && await be?.getAsset?.(plain)) || null;
  }
  const src = img.currentSrc || img.src || "";
  const m = /^data:([^;,]+)?(;base64)?,(.*)$/s.exec(src);
  if (m) {
    const raw = m[2] ? atob(m[3]) : decodeURIComponent(m[3]);
    return new Blob([Uint8Array.from(raw, c => c.charCodeAt(0))], {type: m[1] || ""});
  }
  if (/^blob:/.test(src)) return null;
  try { return await (await fetch(src)).blob(); } catch (e) { return null; }
}
