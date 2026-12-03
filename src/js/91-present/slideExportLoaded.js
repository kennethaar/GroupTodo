/* Wait for a slide's pictures (#543): each loaded, or failed, or 8 s gone. */
async function slideExportLoaded(slide) {
  // resolveAssets fills a picture's src a moment later; give it that moment.
  for (let i = 0; i < 50 && slide.querySelector("img[data-asset]:not([src])"); i++) await new Promise(r => setTimeout(r, 40));
  const imgs = [...slide.querySelectorAll("img")];
  await Promise.race([
    Promise.all(imgs.map(img => img.complete && img.naturalWidth ? null : img.decode?.().catch(() => {}))),
    new Promise(r => setTimeout(r, 8000))]);
}
