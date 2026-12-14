/* A day less than a week off by its weekday, "Mon"; any other by its date,
   "3 Dec", with the year when it is not this one. */
function shortDay(iso) {
  const d = parseISO(iso);
  return d.toLocaleDateString(appLocale(), Math.abs(dateDiffDays(todayISO(), iso)) < 7 ? {weekday: "short"}
    : {day: "numeric", month: "short", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric"});
}
