/* A picture for the file (#543): the part the slide shows (`src`, in the
   picture's own pixels), about twice as big as it is shown (`w`×`h` on the
   1920 px slide), never bigger than it is and at most SLIDE_EXPORT_PIC_MAX
   long. Its own format is kept: a PNG stays a PNG. Untouched when nothing is
   cut or shrunk. {mime, ext, data (base64)}, or null if it cannot be read. */
async function slideExportPic(img, src, w, h) {
  try {
    const blob = await slideExportBlob(img);
    const byName = {jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml"}[
      ((img.dataset.asset || "").split(".").pop() || "").toLowerCase()];
    const mime = ((blob && blob.type) || byName || "image/png").split(";")[0];
    const ext = {"image/jpeg": "jpg", "image/png": "png", "image/gif": "gif", "image/webp": "webp", "image/svg+xml": "svg"}[mime] || "png";
    const k = Math.min(1, 2 * w / src.w, 2 * h / src.h, SLIDE_EXPORT_PIC_MAX / Math.max(src.w, src.h));
    const whole = src.x < 1 && src.y < 1 && src.w > img.naturalWidth - 1 && src.h > img.naturalHeight - 1;
    // A drawing, a moving picture or one already small enough goes in as it is.
    if (blob && (mime === "image/svg+xml" || mime === "image/gif" || (whole && k > 0.99)))
      return {mime, ext, data: await slideExportB64(blob)};
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(src.w * k)); c.height = Math.max(1, Math.round(src.h * k));
    const g = c.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(img, src.x, src.y, src.w, src.h, 0, 0, c.width, c.height);
    const out = await new Promise(r => c.toBlob(r, mime, 0.9));
    if (!out) return null;
    const got = out.type || mime;
    return {mime: got, ext: got === mime ? ext : "png", data: await slideExportB64(out)};
  } catch (e) { return null; }
}
