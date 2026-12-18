/* The prompt npmAiAsk copies, names hidden (#345): {text, hidden}. */
function npmAiText(kind) {
  const title = npmIn(() => pageTitle(NPM.path));
  const list = a => a.map(l => "- " + l).join("\n");
  const hidden = aiHideParts(NPM.space || V.space, {title, outcome: trim(NPM.outcome), purpose: list(NPM.purpose),
    onpurpose: list(NPM.onpurpose), principles: list(NPM.principles), ideas: list(NPM.ideas.map(i => i.t))}), p = hidden.parts;
  const head = (hidden.hid.length ? ASK_HIDE_NOTE : "") + "I am planning a project: \"" + p.title + "\"." + (p.outcome ? " Done means: " + p.outcome + "." : "");
  const text = kind === "rules"
    ? head + (p.purpose ? "\nWhy:\n" + p.purpose : "") +
      (p.onpurpose ? "\nMust achieve:\n" + p.onpurpose : "") +
      (p.principles ? "\nThe rules we play by so far:\n" + p.principles : "") +
      "\n\nSuggest 3 more rules we should play by: standards that hold even when it costs. One short line each, no numbers, nothing else."
    : head + "\nThe ideas I have so far:\n" + p.ideas +
      "\n\nName 3 more things I should think about that are not on the list. One short line each, no numbers, nothing else.";
  return {text, hidden};
}
