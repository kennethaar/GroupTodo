/* What a step's screen shows besides its substeps: the birthdays ahead, the weeks, the mind dump, what you wait for, the projects and someday one by one, the capture
   box, and on the inboxes step Catch up with an AI, which reads your mail
   and meetings: collection, part of getting clear (#516, #508). */
function reviewStepBody(step) {
  const out = [];
  if (step.doors.includes("agenda")) out.push(reviewBirthdays());
  if (step.doors.includes("weeks") && reviewInFrame("weeks")) out.push(reviewWeeks());
  if (step.doors.includes("today")) out.push(reviewMindDump(step));
  if (step.doors.includes("waiting")) out.push(reviewWaitList(step));
  if (step.doors.includes("solitaire")) out.push(reviewProjectCard(step));
  if (step.doors.includes("duel") || step.doors.includes("holdduel")) out.push(reviewSomedayCard(step));
  if (step.doors.includes("capture")) out.push(el("p", {}, el("button", {class: "btn", type: "button", onclick: () => focusCapture()}, "Write it down ›")));
  // A list with no inboxes step: the link on its first Get clear step (reviewCatchUpItem has the rest).
  if (reviewCatchUpStep()?.key === step.key && !catchUpItemStep()) out.push(el("p", {class: "rcatch"},
    el("button", {class: "textbtn", type: "button", onclick: () => openCatchUp()}, "Catch up with an AI"),
    el("span", {class: "plain"}, " reads your mail and meetings for you")));
  return out;
}
