/* Settings > Import: every app we can bring things in from, any time.
   Getting started offers it too, but that row is gone once it is ticked. */
function importSettings(filesRow) {
  return settingsGroup("Import", [...IMPORT_APPS.map(a => settingsRow(a.name, a.hint,
    el("button", {class: "btn sm ghost", "aria-label": "Import from " + a.name, onclick: () => openImport(a.name)}, "Import"))), filesRow]);
}
