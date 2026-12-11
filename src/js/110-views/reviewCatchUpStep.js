/* The step that carries Catch up with an AI: the one about the inboxes or
   mail in Get clear, else the first step of Get clear, else none (#508). */
function reviewCatchUpStep() {
  const clear = reviewSteps().filter(g => reviewPhaseName(g) === "Get clear").flatMap(g => g.steps);
  return clear.find(s => /inbox|e-?mail|mail/i.test(s.text)) || clear[0] || null;
}
