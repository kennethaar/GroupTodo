/* How much a step shown in the review still asks (#508): the cards left on
   the projects or the someday step. While there are, the card's answer is
   the main button, not Done · next. */
function reviewStepLeft(step) {
  const has = id => step.doors.includes(id) && reviewInFrame(id);
  return (has("solitaire") ? reviewProjectDeck().left.length : 0) +
    (has("duel") || has("holdduel") ? reviewSomedayDeck().left.length : 0);
}
