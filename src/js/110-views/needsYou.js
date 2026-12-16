/* #495 Needs you: gathers exceptions across visible areas from the existing
   GTD scanners so Today opens with what needs attention, and nothing else on
   a calm day. Shared by Today and the sidebar dot via memo(). */
function needsYou() {
  return memo("needsYou", () => {
    // 1. Calendar sync failure (only when feeds are configured and last run failed).
    let cal = null;
    if (calFeeds().length) {
      let last = null;
      try { last = JSON.parse(PREF.get("calendar.result", "null")); } catch (_) {}
      if (last && last.failed && last.failed.length) {
        const noServer = last.failed.some(f => /nothing on this computer/i.test(f));
        cal = {
          count: last.failed.length,
          sub: noServer ? "Calendar sync could not reach the local server" : last.failed.join("; "),
        };
      }
    }

    // 2. Late tasks (truly overdue per isLate, excluding WAIT items which belong under waiting past follow-up).
    const late = myOpen()
      .filter(a => a.state !== "WAIT" && isLate(a.block))
      .sort((x, y) => String(lateDay(x.block) || x.due || "").localeCompare(String(lateDay(y.block) || y.due || "")));

    // 3. Waiting-fors past follow-up (same scanner as Waiting for #501, oldest first).
    const waiting = waitingRows()
      .filter(isWaitLate)
      .sort((x, y) => (waitAgeDays(y) || 0) - (waitAgeDays(x) || 0));
    const waitingRed = waiting.some(a => (waitAgeDays(a) || 0) >= 14);

    // 4. Active projects needing attention (late, past deadline, no next action, or unreviewed 3+ weeks).
    const projects = visibleProjects("1")
      .map(r => ({r, n: projectNeeds(r)}))
      .filter(({n}) => n.needs || n.staleWeeks > 0)
      .sort((a, b) => {
        const ra = a.n.late || a.n.pastDeadline ? 0 : a.n.noNext ? 1 : 2;
        const rb = b.n.late || b.n.pastDeadline ? 0 : b.n.noNext ? 1 : 2;
        return ra - rb || (b.n.staleWeeks - a.n.staleWeeks);
      });

    // 5. Weekly review due.
    const review = reviewDue() ? {last: dateIn(getSetting("last_review"))} : null;

    // 6. Unread feedback replies.
    const feedback = feedbackQueue().length;

    const urgentCount = (cal ? 1 : 0) + (late.length ? 1 : 0) + (waiting.length ? 1 : 0);
    const routineCount = (projects.length ? 1 : 0) + (review ? 1 : 0) + (feedback ? 1 : 0);
    const any = urgentCount + routineCount > 0;
    const sev = cal || late.length || waitingRed ? "red"
      : waiting.length || projects.length ? "amber"
      : review || feedback ? "soft" : "";

    return {cal, late, waiting, waitingRed, projects, review, feedback, urgentCount, routineCount, any, sev};
  });
}
