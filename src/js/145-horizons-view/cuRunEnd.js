/* The mini review over, or left early: back to where it was started (#516
   follow-up), a review step as the step. Lines not answered yet stay marked,
   and it says so: Clarify asks about them later. */
function cuRunEnd() {
  const run = CU_RUN, from = run ? run.from : null;
  const left = run && run.phase === "clarify" ? clarifyDeck().filter(r => run.ids.has(r.block.id)).length : 0;
  CU_RUN = null;
  if (left) notify((left === 1 ? "1 line" : left + " lines") + " left. Clarify to zero asks about them.", "info");
  if (!from) { render(); return; }
  if (from.step) REVIEW_STEP = {key: from.step, door: null};
  go(from.view, Object.fromEntries(Object.entries({sub: from.sub, pagePath: from.pagePath}).filter(([, v]) => v)));
}
