/* Optional non-blocking toast after Plan it with an AI when newly created
   first-name people or lookalike orgs might match existing pages (#562). */
function planOfferNameMatch(space, created) {
  if (!created || !created.length) return;
  const items = inSpace(space, () => planNameMatches(created));
  if (!items.length) return;
  const names = items.slice(0, 3).map(x => x.name).join(", ") + (items.length > 3 ? " +" + (items.length - 3) : "");
  const onlyPeople = items.every(x => x.kind === "person");
  const onlyOrgs = items.every(x => x.kind === "org");
  const msg = onlyPeople
    ? (items.length === 1 ? "First-name person added: " : items.length + " first-name people added: ") + names
    : onlyOrgs
    ? (items.length === 1 ? "Org may match an existing one: " : items.length + " orgs may match existing ones: ") + names
    : items.length + " new names may match existing ones: " + names;
  notify(msg, "info", {label: "Match names", run: () => openPlanNameMatch(space, items)});
}
