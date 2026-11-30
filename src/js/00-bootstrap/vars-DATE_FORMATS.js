/* toLocaleDateString builds a new formatter on every call, which is most of
   the cost of a list of a thousand dated lines. These are built once per
   language (appLocale). */
const DATE_FORMATS = {};
const dateFormat = sameYear => {
  const loc = appLocale(), k = loc + "|" + sameYear;
  return DATE_FORMATS[k] || (DATE_FORMATS[k] = new Intl.DateTimeFormat(loc,
    {weekday:"short", day:"numeric", month:"short", year: sameYear ? undefined : "numeric"}));
};
