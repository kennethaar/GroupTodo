/* How long a waiting-for has waited, in days (#501): since it was last
   asked about, or since it was handed over. A follow-up day that has passed
   counts as at least a week, so it reads as late. */
function waitAge(a) {
  const asked = a.block ? askedDays(a.block) : null;
  let days = asked != null ? asked : (a.age || 0);
  if (a.due && a.due < todayISO()) days = Math.max(days, 7);
  return days;
}
