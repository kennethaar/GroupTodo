/* #501 Your own to-do that names another person with an ask/remind verb (and
   no explicit @context) belongs in Next under @agenda, without altering the
   markdown file (P7). */
function isAgendaAsk(b) {
  if (!b || !OPEN_STATES[b.state] || b.state === "WAIT" || blockContext(b)) return false;
  const me = whoAmI();
  const others = peopleOnLine(b).filter(n => !samePerson(n, me));
  if (!others.length) return false;
  const text = (b.title || "").replace(/\[\[[^\]]+\]\]/g, " ");
  return new RegExp("(?<![\\p{L}\\p{N}])(?:" + ASK_VERB +
    "|remind|follow up|talk to|speak with|discuss with|raise with|bring up|minn|p\u00e5minn|snakk med|prat med|ta opp med|erinner|p\u00e5mind)(?![\\p{L}\\p{N}])", "iu").test(text);
}
