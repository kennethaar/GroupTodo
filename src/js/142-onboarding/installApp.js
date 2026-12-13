/* Ask the browser to install this copy; it offers to open the app instead when
   it is already there, and does not say which (#568). Call it straight from a
   click, or the browser refuses. AbortError is the person saying no. */
async function installApp() {
  try { await navigator.install(); }
  catch (e) {
    if (e.name !== "AbortError") notify("Could not install. Look for Install in the browser's menu.", "warn");
    return;
  }
  gsDid("install");
}
