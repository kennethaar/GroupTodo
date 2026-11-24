/* What a captured line asks of you next, from the bar or an add row: keep the
   date words or not, and a verb to start with. */
function capturedSay(made) {
  if (made.when.length) offerKeepWords(made.when, made.path);
  if (!startsWithVerb(made.block.title) && !gtdQuiet())
    notify("Start with a verb you could film: Call, Draft, Buy.", "warn");
}
