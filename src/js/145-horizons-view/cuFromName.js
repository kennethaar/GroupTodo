// Where the mini review goes back to, by the name it has everywhere (P10): a review step by its own name.
function cuFromName() {
  const f = CU_RUN ? CU_RUN.from : {};
  const step = f.step && reviewSteps().flatMap(g => g.steps).find(s => s.key === f.step);
  if (step) return plainTitle(step.text);
  return f.view === "page" && f.pagePath ? pageTitle(f.pagePath) : VIEW_TITLE[f.view] || "Back";
}
