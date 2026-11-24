/* Settings: the one place for setup, at the foot of the sidebar (#397). The
   view keeps its old id, checklists, so vaults' sidebar pages still find it.
   An index of names leads to each part; most-asked first, rare and risky last.
   Routines and lists are things you use, so they live in Routines. */
function viewChecklists() {
  const c = el("div", {class: "wrap setwrap"});
  const v = vaultSettingsParts();
  const cal = calendarSettingsSection();
  const parts = [
    ["toolkit", "Your toolkit", toolkitCard("settings")],   // #497 what the app does for you, first
    ["sync", "Vault & sync", v.sync],
    ["you", "You", v.you],
    ["styles", "Styles", styleSection()],
    ["sidebar", "Sidebar", sidebarSettingsSection()],
    ["writing", "Writing", writingSettingsSection()],
    ["prefs", "Preferences", v.prefs],
    ["area", "Area", v.area],
    cal ? ["calendars", "Calendars", cal] : null,
    // Shown, not one level down: setup you cannot see is setup you search for.
    ["integrations", "Integrations", integrationsSettings()],
    ["advanced", "Advanced", el("div", {}, advancedSettings(), v.danger)],
    // #506 not settings, so last: help and the app itself.
    ["help", "Help", helpSettingsSection()],
    ["app", "About GroupToDo", v.app],
  ].filter(Boolean);
  c.append(vhead("Settings", "Everything you set up, in one place."));
  /* #506 the one setting that protects your tasks leads, while it is not set:
     an exception, not a grey line among the rest. */
  const onDisk = V.backend && (V.backend.kind === "fs" || V.backend.kind === "http");
  if (!onDisk) c.append(el("div", {class: "warnblk", role: "status"},
    el("span", {}, el("b", {}, "Only in this browser. "), "Pick a folder to keep your tasks safe and have them on every device."),
    el("button", {class: "btn primary sm", onclick: () => openSpaceStorageSetup()}, "Choose folder")));
  // #506 find a setting by its words: the parts that do not have them step aside.
  const find = el("input", {type: "search", class: "setfind", placeholder: "Find a setting…", "aria-label": "Find a setting",
    oninput: () => {
      const q = trim(find.value).toLowerCase();
      for (const s of c.querySelectorAll(".setpart")) s.hidden = !!q && !s.textContent.toLowerCase().includes(q);
      for (const b of c.querySelectorAll(".setindex button")) b.hidden = !!q && !!c.querySelector("#" + b.dataset.to)?.hidden;
    }});
  c.append(find);
  c.append(el("nav", {class: "setindex", "aria-label": "Parts of Settings"},
    ...parts.map(([key, label]) => el("button", {class: "textbtn", "data-to": "set-" + key,
      onclick: () => settingsShow(key)}, label))));
  const body = el("div", {class: "setbody"});
  for (const [key, , node] of parts) body.append(el("section", {class: "setpart", id: "set-" + key}, node));
  c.append(body);
  return c;
}
