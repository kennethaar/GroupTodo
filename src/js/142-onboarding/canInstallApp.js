/* Use as an app (#568): only where pressing it can work (P4). A downloaded
   file, a frame, a browser without navigator.install (Edge and Chrome have it
   from 158, on a computer) and the installed window itself get no button. */
function canInstallApp() {
  if (!CAP.served || window.top !== window || typeof navigator.install !== "function") return false;
  return !["standalone", "window-controls-overlay", "minimal-ui"].some(m => matchMedia("(display-mode: " + m + ")").matches);
}
