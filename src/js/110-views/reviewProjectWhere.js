// " · Project 3 of 10" on the project step's where-line, or " · all 10 reviewed" (#508).
function reviewProjectWhere() {
  const {all, left} = reviewProjectDeck();
  return !all.length ? "" : left.length ? " · Project " + (all.length - left.length + 1) + " of " + all.length : " · all " + all.length + " reviewed";
}
