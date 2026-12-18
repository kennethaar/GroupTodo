/* Let AI write it (#344), for one line or a whole ask: the prompt to copy to
   your AI, and its answer pasted back onto the tasks. done(result) runs after
   Use it, and done(null) after Back, so the dialog it came from opens again.
   Names are hidden in the prompt (#345), and it can be edited, so anything the
   hiding missed can be taken out by hand. */
function openAskAI(name, entries, done = null) {
  const space = entries[0]?.space || V.space;
  const count = {folded: 0}, raw = askAiPrompt(entries, name, space, count), many = entries.length > 1;
  const make = real => {
    const hidden = aiHideParts(space, {raw}, name, real);
    return {text: (hidden.on ? ASK_HIDE_NOTE : "") + hidden.parts.raw, hidden, said: hidden.parts.raw};
  };
  const answer = el("textarea", {rows: 8, placeholder: "Paste the AI's answer here", "aria-label": "The AI's answer"});
  const again = () => openAskAI(name, entries, done);
  aiDialog({
    title: many ? "Let AI write the questions" : "Let AI write the question", hint: many ? entries.length + " lines to " + name : name,
    space, make, editable: true, recipient: name, folded: count.folded, reopen: again, answer,
    plain: "The words go on the task" + (many ? "s" : "") + ", to check and change before you send.",
    promptNote: "The prompt has " + (many ? "these tasks" : "this task") + " and the project page" + (many ? "s" : "") + " with your notes, but not the folded ones. " +
      "You can edit it before you copy. " + name + " gets only the question and summary.",
    editPrompt: () => openPromptEditor({space, path: ASK_PROMPT_PATH, standard: ASK_PROMPT_DEFAULT, back: again,
      hint: "{person} is who you ask, {language} the language of the note, {items} the project pages and then the numbered tasks. " +
        "Kept in 8/Prompts/Update questions.md in this area. The answer is read by its numbers and the lines " +
        "Question:, Summary:, Why: and Same as: under each."}),
    cta: () => "Use it", closeLabel: "Back", close: () => { closeModal(); if (done) done(null); },
    use: () => {
      const r = askAiApply(entries, answer.value);
      if (!r.filled && !r.same.length) {
        notify("Paste the AI's answer first. It has Question: under each number.", "warn");
        answer.focus();
        return;
      }
      closeModal();
      render();
      notify((r.filled === 1 ? "1 task has its question now" : r.filled + " tasks have their questions now") +
        (r.same.length ? ", and " + r.same.length + " the same as another " + (r.same.length === 1 ? "is" : "are") + " left out." : "."));
      if (done) done(r);
    },
  });
}
