/* Bring your notes in (#540): pick the app, then Get them out, Convert and
   Open here, each with ◂ Back (P17). An app whose files the importer reads as
   they are starts at Convert. Open here adds the imported folder as a new
   area, beside your list, and ticks Getting started's import. */
function openImport(appName = null, stage = null) {
  const a = IMPORT_APPS.find(x => x.name === appName);
  if (!a) {
    modal({
      center: true, title: "Bring your notes in",
      body: el("div", {},
        el("div", {class: "field", style: "margin-bottom:6px"}, el("label", {}, "Where are they now?")),
        el("div", {class: "impapps"}, ...IMPORT_APPS.map(x => el("button", {class: "impapp", type: "button",
          onclick: () => openImport(x.name)}, el("b", {}, x.name), el("small", {}, x.hint)))),
        el("div", {class: "impnote"}, "Your old files are not changed. You get a new folder with a copy.")),
      foot: [el("div", {style: "flex:1"}), el("button", {class: "btn ghost", onclick: closeModal}, "Not now")],
    });
    return;
  }
  if (a.paste) { toDoPasteStep(); return; }
  const first = a.out ? 0 : 1;
  const at = stage == null ? first : stage;
  const strip = el("div", {class: "impstp", "aria-label": "Steps"}, ...IMPORT_STAGES.map((t, i) =>
    i < first ? null : el("span", {class: i === at ? "on" : i < at ? "ok" : "", "aria-current": i === at ? "step" : null},
      (i < at ? "✓" : String(i + 1 - first)) + " " + t)));
  const back = el("button", {class: "btn ghost", onclick: () => at > first ? openImport(a.name, at - 1) : openImport()}, "◂ Back");
  const next = el("button", {class: "btn primary", onclick: () => openImport(a.name, at + 1)}, "Done, next");
  let body, main;
  if (at === 0) { body = el("ol", {class: "impsteps"}, el("li", {}, a.out)); main = [next]; }
  else if (at === 1) {
    body = el("div", {},
      el("ol", {class: "impsteps"},
        el("li", {}, "Download the importer and open it in Chrome or Edge."),
        el("li", {}, "Choose vault or export folder: pick " + a.pick + "."),
        el("li", {}, "Choose an empty folder, then Import to new folder.")),
      el("div", {class: "impnote"}, "You can close this and come back: Getting started keeps your place."));
    main = [el("a", {class: "btn", href: IMPORTER_PAGE, download: IMPORTER_PAGE}, "⬇ Download the importer"), next];
  } else {
    body = el("p", {style: "margin:0"}, CAP.dirPicker
      ? "Pick the new folder the importer made. It opens here as a new area, next to your list."
      : "This browser cannot open folders. Open GroupToDo in Chrome or Edge on a computer to add the folder.");
    main = CAP.dirPicker ? [el("button", {class: "btn primary", onclick: () => importOpenHere(a.name)}, "Choose the imported folder")] : [];
  }
  modal({
    center: true, title: "Bring your notes from " + a.name,
    body: el("div", {}, importBeta(a.name + " import problem"), strip, body),
    foot: [back, el("div", {style: "flex:1"}), ...main],
  });
  setTimeout(() => (main.at(-1) || back).focus(), 30);
}
