// "Step 7 of 12 · Get current": the one counter of where you are, the same on every screen (#508).
function reviewWhere(step) {
  const groups = reviewSteps(), all = groups.flatMap(g => g.steps);
  const i = all.findIndex(s => s.key === step.key), g = groups.find(x => x.steps.some(s => s.key === step.key));
  return el("div", {class: "rwhere"}, el("b", {}, "Step " + (i + 1) + " of " + all.length), g ? " · " + reviewPhaseName(g) : "",
    // A list shown on the step says how much is on it, as the start page does.
    step.doors.includes("waiting") && reviewDoorCount("waiting") ? " · " + reviewDoorCount("waiting") : "",
    step.doors.includes("solitaire") ? reviewProjectWhere() : "",
    step.doors.includes("today") && mindDumpHead(false)?.head.children.length ? " · " + mindDumpHead(false).head.children.length + " written" : "",
    step.doors.includes("duel") || step.doors.includes("holdduel") ? reviewSomedayWhere() : "");
}
