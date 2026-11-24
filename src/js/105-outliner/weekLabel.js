function weekLabel(monday) {
  const [w] = isoWeek(monday) || [""];
  const fmt = iso => parseISO(iso).toLocaleDateString(appLocale(), {day: "numeric", month: "short"});
  return "Week " + w + " · " + fmt(monday) + " – " + fmt(shiftISO(monday, 6));
}
