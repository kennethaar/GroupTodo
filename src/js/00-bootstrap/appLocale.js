/* Dates in the app's language, not the browser's (#499): the words from the
   chosen language's code::, the order and clock from the browser's region. So
   English on a Norwegian computer is "Monday, 30 November", 14:05: neither
   "mandag" beside English words nor "November 30", 2:05 PM. A language file
   with no code:: keeps the browser's, as before. */
const APP_LOCALE = {key: null, value: undefined};
function appLocale() {
  let code = "";
  try { code = LANG.code || ""; } catch (_) {}
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  const key = code + "|" + nav;
  if (APP_LOCALE.key !== key) { APP_LOCALE.key = key; APP_LOCALE.value = localeFor(code, nav); }
  return APP_LOCALE.value;
}
function localeFor(code, nav) {
  if (!code) return undefined;
  try {
    const lang = new Intl.Locale(code);
    if (lang.region) return lang.toString();
    const region = nav ? new Intl.Locale(nav).maximize().region : "";
    const both = region ? lang.language + "-" + region : "";
    if (both && Intl.DateTimeFormat.supportedLocalesOf(both).length) return both;
    return Intl.DateTimeFormat.supportedLocalesOf(lang.toString()).length ? lang.toString() : undefined;
  } catch (_) { return undefined; }
}
