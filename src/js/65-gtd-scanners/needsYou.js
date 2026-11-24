/* Needs you (#495): every exception from every list, in one place, and only
   while it lasts (P19). Late work; waiting-fors past their follow-up day, or
   two weeks old without one; active projects not reviewed for three weeks;
   and the weekly review once it is due. Each item names its kind and how
   long, so the band can say why it is there. */
function needsYou() {
  const today = todayISO(), out = [];
  for (const a of nextActions())
    if (a.due && a.due < today && a.state !== "WAIT") out.push({kind: "late", a, days: dateDiffDays(a.due, today)});
  for (const a of waitingRows()) {
    const days = a.due ? dateDiffDays(a.due, today) : (a.age || 0);
    if (a.due ? a.due < today : days >= 14) out.push({kind: "wait", a, days});
  }
  for (const p of stalestActiveProjects(Infinity))
    if (p.reviewedDate && p.idleDays >= 21) out.push({kind: "stale", path: p.path, title: p.title, days: p.idleDays});
  if (reviewDue()) out.push({kind: "review", days: daysSinceReview()});
  return out;
}
