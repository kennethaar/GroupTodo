/* The first review of a month, its first seven days: the one that also looks
   at the higher horizons, which David Allen reviews less often than weekly (#508). */
function reviewMonthly() { return +todayISO().slice(8, 10) <= 7; }
