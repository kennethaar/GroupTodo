/* Taken on the way down, as the paperclip is, so the line behind does not
   open for editing; Enter on a focused time plays it too (a native link). */
document.addEventListener("mousedown", e => {
  if (e.button === 0 && e.target.closest && e.target.closest("a.asset-time[data-asset]")) e.preventDefault();
}, true);
document.addEventListener("click", e => {
  const link = e.target.closest && e.target.closest("a.asset-time[data-asset]");
  if (!link) return;
  e.preventDefault();
  e.stopPropagation();
  playAssetAt(link.dataset.asset, +link.dataset.t || 0, link).catch(err =>
    notify("Could not play the recording: " + (err.message || err), "warn"));
}, true);
