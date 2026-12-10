// " · 2 of 7" on the someday step's where-line, or " · all 7 looked at" (#508).
function reviewSomedayWhere() {
  const {all, left} = reviewSomedayDeck();
  return !all.length ? "" : left.length ? " · " + (all.length - left.length + 1) + " of " + all.length : " · all " + all.length + " looked at";
}
