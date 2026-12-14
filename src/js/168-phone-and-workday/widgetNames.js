/* The files in an area's Widgets/ folder, as they are spelled there. Listed
   once for each opened folder: only this app writes there (#474). */
async function widgetNames(backend) {
  if (!WIDGET_NAMES.has(backend)) {
    let names = [];
    try {
      names = backend.kind === "fs" ? (await backend.assetsIn(WIDGET_DIR)).map(n => join(WIDGET_DIR, n))
            : (await backend.names()).filter(isWidgetPath);
    } catch (_) { return []; }
    WIDGET_NAMES.set(backend, names);
  }
  return WIDGET_NAMES.get(backend);
}
