function projectTags(r) {
  const open = openOf(projectActions(r));
  const code = inSpace(r.space, () => statusDirOf(r.path));
  const blockers = inSpace(r.space, () => blockersOf(r.path).map(pageTitle));
  const out = [];
  // Past its own deadline, a project still on is late too, todo dates or not.
  const dl = inSpace(r.space, () => dateIn(getPage(r.path)?.props?.deadline || ""));
  const pastDeadline = (code === "1" || code === "3") && dl && dl < todayISO();
  if (pastDeadline || open.some(a => isLate(a.block))) out.push(el("span", {class: "chip late"}, "late"));
  if (blockers.length) out.push(el("span", {class: "chip late"}, "blocked by " + blockers.join(", ")));
  if (autoWaiting(r)) out.push(el("span", {class: "chip today", title: "Every open step is waiting on somebody"}, "Waiting for · auto"));
  if ((code === "1" || code === "3") && !open.length && !inSpace(r.space, () => isStandIn(r.path))) out.push(el("span", {class: "chip miss"}, "no next step"));
  return out;
}
