/* A drawing's PNG copy (#543), at twice its size on the slide, for an
   Impress that cannot read the SVG. Base64, or "" if it would not draw. */
async function slideExportPng(svg, w, h) {
  try {
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await img.decode();
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * 2)); c.height = Math.max(1, Math.round(h * 2));
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/png").split(",")[1];
  } catch (e) { return ""; }
}
