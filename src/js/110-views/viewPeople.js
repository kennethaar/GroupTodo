/* #509 People: three clear zones (Owes you · In open work · folded directory).
   Organisations stays its own sidebar view. Contacts & replies live under ⋯. */
function viewPeople() {
  const sub = subNow();
  const c = el("div", {class: "wrap" + (sub === "board" ? " wide" : " lwide")});
  const all = peopleRows();
  const personPagesN = allPages(q => pageKind(q) === "person").length;
  const importAct = () => canPickPhoneContacts()
    ? chipMenu("Import contacts", "Pick a letter", lettered([
        ["Import .vcf file", "from the phone, Outlook or Google Contacts", pickVCardFile],
        ["Pick from phone", "the contacts you choose on this phone", pickPhoneContacts]]))
    : pickVCardFile();
  const moreActs = [
    ["Import contacts", importAct],
    personPagesN ? ["Export contacts (.vcf)", () => exportPeopleVCards()] : null,
    null,
    ["Paste a reply", () => importUpdatePasted()],
    ["Import a reply", () => importUpdateFromFile()],
  ].filter((x, i, arr) => x !== null || (i > 0 && arr[i - 1] !== null && i < arr.length - 1));

  c.append(vhead("People", all.length ? String(all.length) : null,
    newBtn("person", () => pickName({title: "Person", items: [], prefix: "p",
      onPick: n => { if (n) openPersonPage(n); }})),
    viewSeg("people", moreActs)));

  if (!whoAmI()) c.append(el("div", {class: "news"}, el("div", {},
    "Put your name in and you will show up here. ",
    el("button", {class: "textbtn", onclick: () => openVaultDialog()}, "Your name"))));

  if (sub === "board") { c.append(peopleBoard(all)); return c; }

  const card = r => el("div", {class: "cardbox", onclick: () => openPersonPage(r.name)},
    avatarNode(r.name, 36), el("h4", {}, personNameAt(r.name) + (r.me ? " (you)" : "")),
    el("p", {}, (r.owes ? "Owes you " + r.owes + (r.oldest > 0 ? " · " + r.oldest + "d" : "") : r.open.length + " open")
      + (r.toRaise ? " · " + r.toRaise + " to raise" : "")),
    !r.me && !r.member && !r.household && r.waitLate
      ? el("button", {class: "btn sm", type: "button", onclick: e => { e.stopPropagation(); openAskForUpdate(r.name); }}, "Ask for update")
      : null);

  const list = (hits, q) => {
    if (!hits.length) {
      return [el("div", {class: "card"},
        el("div", {class: "p509-empty"}, q ? "No people match \u201c" + q + "\u201d." : "Nobody here yet."))];
    }
    const owes = hits.filter(r => r.owes > 0);
    const active = hits.filter(r => r.owes === 0 && (r.open.length > 0 || r.toRaise > 0));
    const rest = hits.filter(r => r.owes === 0 && r.open.length === 0 && r.toRaise === 0);
    const hasAbove = owes.length > 0 || active.length > 0;
    const out = [];

    if (owes.length) {
      const anyAsk = owes.some(r => !r.me && !r.member && !r.household && r.waitLate);
      out.push(el("section", {class: "p509-sec", data: {p509: "owes"}},
        el("div", {class: "sec-h first"},
          el("h2", {}, "Owes you"),
          el("span", {class: "sub"}, owes.length + (owes.length === 1 ? " person · oldest first" : " people · oldest first"))),
        el("div", {class: "card"}, ...owes.map(r => personRow(r, {owedGroup: anyAsk})))));
    }

    if (active.length) {
      out.push(el("section", {class: "p509-sec", data: {p509: "active"}},
        el("div", {class: "sec-h" + (!owes.length ? " first" : "")},
          el("h2", {}, "In open work"),
          el("span", {class: "sub"}, String(active.length))),
        el("div", {class: "card"}, ...active.map(r => personRow(r)))));
    }

    if (rest.length) {
      const renderRestCard = quiet => {
        const shown = rest.slice(0, PEOPLE_UI.dirShown);
        const rc = el("div", {class: "card"}, ...shown.map(r => personRow(r, {quiet})));
        const left = rest.length - shown.length;
        if (left > 0) {
          const step = Math.min(50, left);
          rc.append(el("button", {
            type: "button", class: "p509-more",
            onclick: () => { PEOPLE_UI.dirShown += 50; render(); },
          }, "Show " + step + " more (" + left + " left)"));
        }
        return rc;
      };
      if (!hasAbove || q) {
        out.push(el("section", {class: "p509-sec", data: {p509: "rest"}},
          hasAbove ? el("div", {class: "sec-h"}, el("h2", {}, "Everyone else"), el("span", {class: "sub"}, String(rest.length))) : null,
          renderRestCard(hasAbove)));
      } else {
        out.push(el("button", {
          type: "button", class: "fold-row p509-fold",
          "aria-expanded": String(PEOPLE_UI.dirOpen),
          onclick: () => { PEOPLE_UI.dirOpen = !PEOPLE_UI.dirOpen; render(); },
        },
          el("span", {}, el("b", {}, "Everyone else"), " · " + rest.length + "\u00a0" + (rest.length === 1 ? "person" : "people") + " with nothing open"),
          el("span", {class: "ny-verb"}, PEOPLE_UI.dirOpen ? "Hide ▴" : "Show ▾")));
        if (PEOPLE_UI.dirOpen) out.push(renderRestCard(true));
      }
    }
    return out;
  };

  const f = textFilter("people", "Filter all " + all.length + " people\u2026", all,
    r => [r.name, ...r.aliases, r.topOwed, ...r.spaces, ...personOrgs(r.name)].join(" "),
    sub === "cards"
      ? (hits, q) => hits.length
        ? el("div", {class: "cardgrid"}, ...hits.map(card))
        : el("div", {class: "card"}, el("div", {class: "p509-empty"}, q ? "No people match \u201c" + q + "\u201d." : "Nobody here yet."))
      : list);

  c.append(fbar(f.input), f.host);
  loadSpacesForPeople();
  return c;
}
