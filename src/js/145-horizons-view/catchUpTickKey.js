/* The tick of Catch up with an AI on its step of the weekly review (#516
   follow-up): one of this week's ticks, but none of the step's substeps, so
   the step is done without it and it is never written to your page. */
function catchUpTickKey(step) {
  return "catchup › " + step.key;
}
