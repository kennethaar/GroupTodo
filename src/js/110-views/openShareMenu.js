/* Consolidated Share menu from the page header (#566): Copy link, Copy file
   path, Copy for AI, Export / share page (and Share contact on people). */
function openShareMenu(path, space = V.space) {
  const meta = inSpace(space, () => ({
    kind: pageKind(path), title: pageTitle(path),
    email: isEmailPage(path), journal: isJournalPath(path),
    hasBlocks: !!(getPage(path)?.blocks || []).length,
  }));
  const ic = d => el("span", {html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"}).firstChild;
  const row = (d, label, run) => el("button", {type: "button", class: "pm-row", onclick: () => { closeModal(); inSpace(space, run); }},
    ic(d), el("span", {class: "pm-lbl"}, label));
  const list = el("div", {class: "pm-share-list"});
  list.append(
    row('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      "Copy link", () => copyLinkTo(deepLink(path), pageTitle(path))),
    row('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
      "Copy file path", () => copyPathTo(path)));
  if (meta.email) {
    list.append(row('<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>',
      "Plan it with an AI", () => openPlanWithAI(planSourceOfEmail(path))));
  } else if (meta.hasBlocks) {
    list.append(row('<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>',
      "Copy for AI", () => openPageAiMenu(path)));
  }
  if (!meta.journal) {
    list.append(row('<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
      "Export / share page", () => openExportPage(path)));
  }
  if (meta.kind === "person") {
    list.append(row('<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
      "Share contact", () => shareContact(path)));
  }
  modal({title: "Share \u201C" + meta.title + "\u201D", body: list, center: true});
}
