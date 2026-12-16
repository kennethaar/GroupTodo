/* ============================================================
   ORGANISATIONS -- separate view with matching B1 zones (#509)
   ============================================================ */
function viewOrgs() {
  const sub = subNow();
  const c = el("div", {class: "wrap" + (sub === "board" ? " wide" : " lwide")});
  const orgs = dirPagesInVisible("org");
  c.append(vhead("Organisations", orgs.length ? String(orgs.length) : null,
    newBtn("organisation", () => pickName({title: "Organisation", items: [], prefix: "o",
      onPick: n => { followLink("o/" + n); }})),
    viewSeg("orgs")));
  const projectsOf = name => workingProjects().filter(r => projectOrgs(r).some(o => o.toLowerCase() === name.toLowerCase()));
  if (sub === "board") { c.append(orgBoard(orgs, projectsOf)); return c; }

  const allWait = waitingRows();
  const rows = orgs.map(o => {
    const name = inSpace(o.space, () => pageTitle(o.path));
    const ps = projectsOf(name);
    const open = [...new Map([...ps.flatMap(r => openOf(projectActions(r))),
      ...orgOpenWork(baseName(o.path))].map(a => [a.block || a, a])).values()];
    const openBlocks = new Set(open.map(a => a.block));
    const owed = allWait.filter(a => openBlocks.has(a.block) || waitsOn(a).some(w => personOrgs(w).some(po => po.toLowerCase() === name.toLowerCase())));
    const oldest = owed.length ? Math.max(0, ...owed.map(a => waitAgeDays(a) || 0)) : 0;
    const waitLate = owed.some(isWaitLate);
    return {o, name, what: pageProp(o.space, o.path, "what"), ps, open, owes: owed.length, oldest, waitLate};
  }).sort((a, b) =>
    ((b.owes > 0) - (a.owes > 0))
    || (b.oldest - a.oldest)
    || (b.waitLate - a.waitLate)
    || (b.owes - a.owes)
    || (b.ps.length - a.ps.length)
    || (b.open.length - a.open.length)
    || a.name.localeCompare(b.name));

  const list = (hits, q) => {
    if (!hits.length) {
      return [el("div", {class: "card"},
        el("div", {class: "p509-empty"}, q ? "No organisations match \u201c" + q + "\u201d."
          : "No organisations yet. Add a client, employer or club above."))];
    }
    const owes = hits.filter(x => x.owes > 0);
    const active = hits.filter(x => x.owes === 0 && (x.ps.length > 0 || x.open.length > 0));
    const rest = hits.filter(x => x.owes === 0 && x.ps.length === 0 && x.open.length === 0);
    const hasAbove = owes.length > 0 || active.length > 0;
    const out = [];

    if (owes.length) {
      out.push(el("section", {class: "p509-sec", data: {p509: "owes"}},
        el("div", {class: "sec-h first"},
          el("h2", {}, "Owes you"),
          el("span", {class: "sub"}, owes.length + (owes.length === 1 ? " organisation · oldest first" : " organisations · oldest first"))),
        el("div", {class: "card"}, ...owes.map(x => orgRow(x)))));
    }

    if (active.length) {
      out.push(el("section", {class: "p509-sec", data: {p509: "active"}},
        el("div", {class: "sec-h" + (!owes.length ? " first" : "")},
          el("h2", {}, "In open work"),
          el("span", {class: "sub"}, String(active.length))),
        el("div", {class: "card"}, ...active.map(x => orgRow(x)))));
    }

    if (rest.length) {
      const renderRestCard = quiet => {
        const shown = rest.slice(0, PEOPLE_UI.orgShown);
        const rc = el("div", {class: "card"}, ...shown.map(x => orgRow(x, {quiet})));
        const left = rest.length - shown.length;
        if (left > 0) {
          const step = Math.min(50, left);
          rc.append(el("button", {
            type: "button", class: "p509-more",
            onclick: () => { PEOPLE_UI.orgShown += 50; render(); },
          }, "Show " + step + " more (" + left + " left)"));
        }
        return rc;
      };
      if (!hasAbove || q) {
        out.push(el("section", {class: "p509-sec", data: {p509: "rest"}},
          hasAbove ? el("div", {class: "sec-h"}, el("h2", {}, "Other organisations"), el("span", {class: "sub"}, String(rest.length))) : null,
          renderRestCard(hasAbove)));
      } else {
        out.push(el("button", {
          type: "button", class: "fold-row p509-fold",
          "aria-expanded": String(PEOPLE_UI.orgOpen),
          onclick: () => { PEOPLE_UI.orgOpen = !PEOPLE_UI.orgOpen; render(); },
        },
          el("span", {}, el("b", {}, "Other organisations"), " · " + rest.length + "\u00a0with nothing open"),
          el("span", {class: "ny-verb"}, PEOPLE_UI.orgOpen ? "Hide ▴" : "Show ▾")));
        if (PEOPLE_UI.orgOpen) out.push(renderRestCard(true));
      }
    }
    return out;
  };

  const f = textFilter("orgs", "Filter all " + rows.length + " organisations\u2026", rows,
    x => [x.name, x.what].join(" "), list);
  c.append(fbar(f.input), f.host);
  return c;
}
