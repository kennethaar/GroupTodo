// The step after this one still to do, else any one still to do, else null: then it is the finish.
function reviewNextAfter(step, all, ticks) {
  const i = all.findIndex(s => s.key === step.key);
  return all.slice(i + 1).find(s => !ticks.has(s.key)) || all.find(s => s.key !== step.key && !ticks.has(s.key)) || null;
}
