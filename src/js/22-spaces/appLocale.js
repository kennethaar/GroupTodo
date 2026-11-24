/* The language dates and numbers are written in: the app's, not the
   browser's (#499), so a day is never "mandag" beside English words. */
function appLocale() {
  return (LANG && LANG.on && LANG.code) || document.documentElement.lang || "en";
}
