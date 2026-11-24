/* Next is for doing, so it reads by where you are: one header per context,
   said once, with its count, and the rows under it (#315). The list comes
   sorted, so a group stands where its most urgent row would. The Journal is
   for capture and never groups. A header is a button: it shows that context
   alone. #501 a to do of yours that names someone to ask, with no context, is
   an agenda item: it groups under @agenda, the list for your next talk, and
   its header opens Waiting for, where Talking to narrows to one person. */
function contextGroupedCard(list, emptyText, rowOpts = {}) {
  const me = whoAmI();
  const asks = a => a.state === "TODO" && (a.mention || peopleOnLine(a.block || a).some(n => !samePerson(n, me)));
  const gk = a => a.context || (asks(a) ? AGENDA_KEY : "");
  const at = new Map();
  list.forEach(a => { if (!at.has(gk(a))) at.set(gk(a), at.size); });
  if (at.size < 2) return taskCard(list, emptyText, Object.assign({grouped: at.size === 1 && list.length > 0}, rowOpts));
  const n = new Map([...at.keys()].map(k => [k, list.filter(a => gk(a) === k).length]));
  const sorted = list.map((a, i) => [a, i]).sort((x, y) => at.get(gk(x[0])) - at.get(gk(y[0])) || x[1] - y[1]).map(x => x[0]);
  const opts = Object.assign({grouped: true}, rowOpts);
  return pagedCard(sorted, (a, i) => {
    const row = taskRow(a, opts), k = gk(a);
    if (i && gk(sorted[i - 1]) === k) return row;
    const agenda = k === AGENDA_KEY;
    const head = el("button", {type: "button", class: "jgroup ngroup",
      title: agenda ? "What to raise with someone: open Waiting for, then Talking to" : "Show only " + (k ? "@" + k : "actions with no context"),
      onclick: () => agenda ? go("waiting") : go("next", {ctxFilter: k || CTX_NONE})},
      agenda ? el("span", {class: "ngname"}, "@agenda") : k ? el("span", {class: "ngname"}, contextLabel(k)) : el("span", {class: "none"}, "No context"),
      el("span", {class: "n"}, String(n.get(k))));
    const both = document.createDocumentFragment();
    both.append(head, row);
    return both;
  }, emptyText);
}
