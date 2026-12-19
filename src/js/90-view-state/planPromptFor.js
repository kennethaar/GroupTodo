/* The prompt for src. For the dialog (real given), {text, hidden, said}: names
   hidden in what is yours unless real (aiHideParts), and said is your own
   words in it. The app's own sentences are put round them after that, so no
   word of them is taken for a name: somebody called "The". */
function planPromptFor(src, cands, real = null) {
  const ctxs = ctxFolderOrder(contextList()), own = planTemplate(src.space);
  const yours = {
    name: whoAmI() || "the user",
    contexts: ctxs.map(c => "[[c/" + c + "]]").join(" "),
    title: src.project ? src.project.title : "",
    outcome: src.project ? trim(getPage(src.project.path)?.props?.outcome || "") : "",
    projects: cands.map(c => "- " + c.title).join("\n"),
    people: planKnownNames(src.text).join(", "),
    text: src.text,
  };
  // A prompt you wrote yourself may have names in it too; the standard one has not.
  const hidden = real === null ? null : aiHideParts(src.space || V.space, own === PLAN_PROMPT_DEFAULT ? yours : {...yours, own}, "", real);
  const p = hidden ? hidden.parts : yours;
  const fill = {
    name: p.name, text: p.text,
    contexts: p.contexts || "(this area has none yet: leave the context out)",
    project: p.title
      ? "The text belongs to the existing project \"" + p.title + "\"" + (p.outcome ? " (done when: " + p.outcome + ")" : "") +
        ". Use exactly that name as the project name. If the text already has a next action (a TODO or WAIT line), " +
        "write that one again, word for word, and no other."
      : "",
    projects: p.projects
      ? "These projects already exist and may be the same thing. If one of them is, use its name exactly as written " +
        "as the project name; if none is, make a new one:\n" + p.projects
      : "",
    people: p.people ? "Already known, write them exactly like this: " + p.people : "",
  };
  const text = (p.own || own).replace(/\{(name|contexts|project|projects|people|text)\}/g, (m, k) => fill[k]).replace(/\n{3,}/g, "\n\n");
  if (!hidden) return text;
  return {text: (hidden.on ? ASK_HIDE_NOTE.trim() + " In a link, write [[p/#person1]] and [[o/#org1]].\n\n" : "") + text, hidden, said: p.projects + "\n" + p.text};
}
