/* The one test for late, wherever it is shown or counted (#569). */
function isLate(b) {
  const day = lateDay(b);
  return !!day && day < todayISO();
}
