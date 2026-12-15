/* #503 What a project's one line in Projects says, worked out once a draw:
   its next action, how many of its actions are late, whether an active one
   has nothing to do next, how many weeks since its review when that is stale
   (3+ weeks, Active and Waiting for only: Someday has a step of its own in
   the weekly review), and done of all. Late is a late action, or the
   project past its own deadline. Needs you is late or no next action;
   a stale review is for the weekly review and does not count. */
function projectNeeds(r) {
  return memo("pneeds:" + (r.space || V.space || "") + "|" + r.path, () => {
    const open = openOf(projectActions(r)), tally = projectTally(r);
    const code = inSpace(r.space, () => statusDirOf(r.path));
    const held = !!inSpace(r.space, () => projectHold(r.path));
    const next = open.find(a => a.state === "DOING") || open.find(a => a.state === "TODO") || open[0] || null;
    const late = open.filter(a => isLate(a.block)).length;
    // v1.263.1 as on the card (projectTags): past its own deadline, a project still on is late.
    const dl = inSpace(r.space, () => dateIn(getPage(r.path)?.props?.deadline || ""));
    const pastDeadline = (code === "1" || code === "3") && !!dl && dl < todayISO();
    const noNext = code === "1" && !held && inSpace(r.space, () => isStuckProject(r.path, r.space));
    const rev = inSpace(r.space, () => dateIn(getPage(r.path)?.props?.reviewed));
    const idle = rev ? dateDiffDays(rev, todayISO()) : null;
    const staleWeeks = (code === "1" || code === "3") && idle != null && idle >= 21 ? Math.floor(idle / 7) : 0;
    return {next, late, pastDeadline, noNext, staleWeeks, needs: late > 0 || pastDeadline || noNext, done: tally.done, total: open.length + tally.done, code, held};
  });
}
