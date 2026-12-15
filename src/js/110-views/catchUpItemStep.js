/* The step that shows Catch up with an AI as an item of its own (#516
   follow-up): the inboxes or mail step of Get clear. A list with none such
   has the link on its first Get clear step instead (reviewStepBody). */
function catchUpItemStep() {
  const s = reviewCatchUpStep();
  return s && /inbox|e-?mail|mail/i.test(s.text) ? s : null;
}
