/* The AI's answer to a Catch up prompt (#516 follow-up), by the code on its
   first line: {rows} with what changed, or {error} to say. No code means the
   AI did not get the end of the prompt, as when a long one is cut off; a code
   of no prompt kept here means an older prompt. ai is the AI's name. */
function catchUpRead(raw, ai = "The AI") {
  const text = String(raw || "");
  if (!trim(text)) return {error: "Paste the AI's answer first."};
  const code = (/(?:^|\n)[^\S\n]*(?:[-*>`]+\s*)*\**CATCHUP\**\s*:?\s*([A-Z0-9]{4})\b/i.exec(text) || [])[1];
  if (!code) return {error: "No code in this answer. " + ai + " may not have got the whole prompt. Copy it again."};
  const run = catchUpRuns().find(r => r.code === code.toUpperCase());
  if (!run) return {error: "This answer is for an older prompt. Copy a new one."};
  return {rows: parseCatchUp(text, run.refs), code: run.code};
}
