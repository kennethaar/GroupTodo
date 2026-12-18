/* The prompt for src. For the dialog (real given), {text, hidden, said}: names
   hidden in what it is filled with unless real (aiHideParts), and said is your
   own words in it. */
function planPromptFor(src, cands, real = null) {
  const name = whoAmI() || "the user";
  const ctxs = ctxFolderOrder(contextList());
  const people = planKnownNames(src.text);
  const fill = {
    name,
    contexts: ctxs.length ? ctxs.map(c => "[[c/" + c + "]]").join(" ") : "(this area has none yet: leave the context out)",
    project: src.project
      ? "The text belongs to the existing project \"" + src.project.title + "\"" +
        (trim(getPage(src.project.path)?.props?.outcome || "") ? " (done when: " + trim(getPage(src.project.path).props.outcome) + ")" : "") +
        ". Use exactly that name as the project name."
      : "",
    projects: cands.length
      ? "These projects already exist and may be the same thing. If one of them is, use its name exactly as written " +
        "as the project name; if none is, make a new one:\n" + cands.map(c => "- " + c.title).join("\n")
      : "",
    people: people.length ? "Already known, write them exactly like this: " + people.join(", ") : "",
    text: src.text,
  };
  const own = planTemplate(src.space), put = (t, f) => t.replace(/\{(name|contexts|project|projects|people|text)\}/g, (m, k) => f[k]).replace(/\n{3,}/g, "\n\n");
  if (real === null) return put(own, fill);
  // A prompt you wrote yourself may have names in it too; the standard one has not.
  const hidden = aiHideParts(src.space || V.space, own === PLAN_PROMPT_DEFAULT ? fill : {...fill, own}, "", real), {parts} = hidden;
  return {text: (hidden.on ? ASK_HIDE_NOTE.trim() + " In a link, write [[p/#person1]] and [[o/#org1]].\n\n" : "") + put(parts.own || own, parts), hidden, said: parts.projects + "\n" + parts.text};
}
