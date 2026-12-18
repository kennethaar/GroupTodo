/* Copy for AI ▸ Slides (#483), mockup B: the prompt that turns text into a
   talk, the pictures the AI may pick from (and the names it cannot read),
   then a box for its answer. Make the slides puts the answer under the line
   (place, as slideAiApply takes it). The pictures are shuffled again on
   every copy, so the same text gets other pictures. */
async function openSlidesWithAI(src, place = null) {
  if (src && src.folded && !trim(src.text)) { notify("Nothing to make slides of: folded notes and text pasted under a line are not sent. Copy its text onto a line first.", "warn"); return; }
  if (!src || !trim(src.text)) { notify("Nothing to make slides of: the line is empty.", "warn"); return; }
  const pics = await slideAiPics(src.path, src.space);
  const key = [src.space, src.path, ...(src.ids || [])].join("\u0000");
  const make = real => {
    const hidden = aiHideParts(src.space || V.space, {text: src.text, pics: slideAiOrder(pics.names, pics.used).join("\n")}, "", real);
    return {text: (hidden.on ? ASK_HIDE_NOTE : "") + slideAiPrompt(hidden.parts.text, hidden.parts.pics.split("\n").filter(Boolean)),
      hidden, said: hidden.parts.text};
  };
  const answer = el("textarea", {rows: 8, placeholder: "Paste the AI's answer here", "aria-label": "The AI's answer"});
  if (SLIDE_AI_DRAFT.key === key) answer.value = SLIDE_AI_DRAFT.answer;
  const n = pics.unreadable.length;
  const where = (src.space ? src.space + " › " : "") + SLIDE_AI_DIR;
  aiDialog({
    title: "Make slides with an AI", space: src.space || V.space, make, folded: src.folded, reopen: () => openSlidesWithAI(src, place), answer,
    folds: pics.names.length ? [el("div", {style: "font-size:13px"},
      el("div", {}, "Pictures: " + pics.names.length + " in " + where),
      n ? el("details", {},
        el("summary", {}, n + (n === 1 ? " name says" : " names say") + " nothing about the picture"),
        el("ul", {style: "margin:4px 0 0 18px;padding:0"}, ...pics.unreadable.slice(0, 12).map(x => el("li", {}, x)),
          n > 12 ? el("li", {}, "and " + (n - 12) + " more") : null),
        el("div", {class: "hint", style: "margin-top:4px"},
          "Rename them with a few words about what they show, so the AI can pick them.")) : null)] : [],
    cta: () => "Make the slides",
    use: () => {
      const made = slideAiApply(src, place, answer.value);
      if (!made) { notify("No lines in that. Paste the AI's whole answer: the list in its ``` block.", "warn"); return; }
      SLIDE_AI_DRAFT = {key: "", answer: ""};
      closeModal();
      notify(made + (made === 1 ? " line" : " lines") + " made into slides. Ctrl+Z takes them out.");
    },
  });
  answer.addEventListener("input", () => { SLIDE_AI_DRAFT = {key, answer: answer.value}; });
}
