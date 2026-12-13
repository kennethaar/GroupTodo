/* The list itself. The import comes first, for everybody who clicked past it
   on the welcome screen; ✕ means nothing to bring. Use as an app is optional
   too (#568). Each job has Go, each
   rule Show; a done one is ticked and has nothing to press. */
function gsPanel() {
  const shut = () => { GS_OPEN = false; gsLaunchDraw(); };
  const visit = (view, force = null) => { GS_OPEN = false; GS_FORCE = force; go(view); };
  const item = (k, label, small, done, ...acts) => el("div", {class: "gsit" + (done ? " ok" : ""), data: {k}},
    el("span", {class: "gsc", "aria-hidden": "true"}, done ? "✓" : ""),
    el("span", {class: "gsw"}, el("span", {class: "gsl"}, label), el("small", {}, (done ? "Done · " : "") + small)),
    ...(done ? [] : acts));
  const imp = PREF.get("gs.import", ""), app = PREF.get("gs.install", "");
  return el("div", {id: "gsPanel", class: "gspanel", role: "region", "aria-label": "Getting started"},
    el("div", {class: "gshead"}, el("b", {}, "Getting started"),
      el("button", {class: "iconbtn", type: "button", "aria-label": "Close", title: "Close", onclick: shut}, "✕")),
    imp === "x" ? null : item("import", "Bring notes from another app", "Obsidian, Logseq, WorkFlowy… · optional", imp === "1",
      el("button", {class: "btn sm ghost", type: "button", onclick: () => { shut(); openImport(); }}, "Open"),
      el("button", {class: "textbtn gsx", type: "button", "aria-label": "Nothing to bring", title: "Nothing to bring",
        onclick: () => { PREF.set("gs.import", "x"); gsLaunchDraw(); }}, "✕")),
    app === "x" || !canInstallApp() ? null : item("install", "Use as an app", "From " + location.host + " · optional", app === "1",
      el("button", {class: "btn sm ghost", type: "button", onclick: installApp}, "Install or open"),
      el("button", {class: "textbtn gsx", type: "button", "aria-label": "Not now", title: "Not now",
        onclick: () => { PREF.set("gs.install", "x"); gsLaunchDraw(); }}, "✕")),
    ...GS_JOBS.map(j => item(j.k, j.label, j.page, gsDone(j.k),
      el("button", {class: "btn sm ghost", type: "button", onclick: () => visit(j.view)}, "Go"))),
    el("div", {class: "gssec"}, "Lines inside lines"),
    ...GS_RULES.map(r => item(r.k, OUTLINE_LESSON.rules[r.n], r.how, gsDone(r.k),
      el("button", {class: "btn sm ghost", type: "button",
        onclick: () => { PREF.set("gs.rc." + r.k, ""); visit(r.view, r.k); }}, "Show"))),
    el("div", {class: "gsfoot"}, "Each one ticks itself when you do it or watch it."));
}
