/* The entries of a zip whose names pass `want`, as text (#546). Word,
   LibreOffice and PowerPoint files are zips of XML; the browser inflates them
   itself, so no library is needed. */
async function unzipTexts(blob, want) {
  const buf = new Uint8Array(await blob.arrayBuffer());
  const dv = new DataView(buf.buffer);
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--)
    if (dv.getUint32(i, true) === 0x06054b50) { end = i; break; }
  if (end < 0) return {};
  const count = dv.getUint16(end + 10, true), dec = new TextDecoder(), out = {};
  let at = dv.getUint32(end + 16, true);
  for (let n = 0; n < count && at + 46 <= buf.length && dv.getUint32(at, true) === 0x02014b50; n++) {
    const method = dv.getUint16(at + 10, true), size = dv.getUint32(at + 20, true);
    const len = dv.getUint16(at + 28, true), skip = len + dv.getUint16(at + 30, true) + dv.getUint16(at + 32, true);
    const local = dv.getUint32(at + 42, true);
    const name = dec.decode(buf.subarray(at + 46, at + 46 + len));
    at += 46 + skip;
    if (!want(name)) continue;
    const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
    const raw = buf.subarray(start, start + size);
    try {
      if (method === 0) out[name] = dec.decode(raw);
      else if (method === 8) out[name] = await new Response(new Blob([raw]).stream()
        .pipeThrough(new DecompressionStream("deflate-raw"))).text();
    } catch (_) { /* a damaged part: the rest still counts */ }
  }
  return out;
}
