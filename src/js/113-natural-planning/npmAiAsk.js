/* Copies a prompt for the area's AI and opens it. kind is "ideas" (Brainstorm) or "rules" (Rules we play by).
   NPM.ai says which question waits for the answer: true for ideas, as drafts from before #277 have it, or "rules". */
function npmAiAsk(kind) {
  const {text, hidden} = npmAiText(kind);
  copyText(text, "Prompt copied" + (hidden.hid.length ? ", names hidden" : "") + ". Paste it into your AI, then paste its answer here.", "Copy this into your AI");
  const url = planAiOf(NPM.space);
  if (url) window.open(url, "_blank", "noopener");
  NPM.ai = kind === "rules" ? "rules" : true; npmSave(); render();
}
