/* #501 Waiting age, snooze (follow::) and late thresholds: quiet below a week,
   amber after a week, red after two weeks (or past Due). */
const FOLLOW_PROP = "follow";
const followUntil = b => b ? dateIn(blockProp(b, FOLLOW_PROP)) : null;
const waitSnoozed = b => { const f = followUntil(b); return !!(f && f > todayISO()); };
const waitAgeDays = a => {
  if (!a) return null;
  const asked = a.block ? askedDays(a.block) : null;
  if (asked != null) return Math.max(0, asked);
  return a.age != null ? Math.max(0, a.age) : null;
};
const waitRedDays = () => Math.max(2, CFG.waitFollowUpDays || 14);
const waitAmberDays = () => Math.max(1, Math.round(waitRedDays() / 2));
const isWaitLate = a => {
  if (!a || (a.block && waitSnoozed(a.block))) return false;
  if (a.block && isLate(a.block)) return true;
  const d = waitAgeDays(a);
  return d != null && d >= waitAmberDays();
};
const waitAgeTone = a => {
  if (!a || (a.block && waitSnoozed(a.block))) return "quiet";
  const d = waitAgeDays(a);
  if (d != null && d >= waitRedDays()) return "red";
  if (d != null && d >= waitAmberDays()) return "amber";
  return "quiet";
};
const waitDaysText = d => d === 0 ? "today" : d === 1 ? "1 day" : d + " days";
