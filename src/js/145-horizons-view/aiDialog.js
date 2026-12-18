/* A dialog that hands a prompt to an AI and takes its answer back, the same for
   Plan, Slides and Let AI write it (#345). What you do next is the blue button:
   Copy, then, with an answer pasted, the one that uses it. The prompt is folded:
   Copy is all most need.
   make(real): {text, hidden, said}, the prompt, aiHideParts' answer, and your own
   words in it. recipient: who it is about, who may have no page. editable: the prompt may be changed by hand, and stays so when a
   name is hidden. use(): what the button does; cta(): its words. notes go under
   step 1, folds after the prompt, under below the answer.
   Gives {refill} to make the prompt anew. */
function aiDialog({title, hint, space, make, editable = false, folded = 0, reopen, recipient = "", editPrompt = null, promptNote = "", notes = [], folds = [],
                   answer, plain = "", under = [], cta, use, close = closeModal, closeLabel = "Close"}) {
  let real = false, made = null, edited = false;
  const box = el("textarea", {rows: 9, class: "aiprompt", "aria-label": "The prompt", ...(editable ? {} : {readonly: "readonly"})});
  const hideAt = el("div", {}), says = el("div", {class: "hint aisays", role: "status"}, plain);
  const refill = () => {
    edited = edited || editable && !!made && box.value !== made.text;
    if (edited) {
      const own = askUnhide(box.value.replace(ASK_HIDE_NOTE, ""), aiHideKeys(), made.hidden).text;
      const hidden = aiHideParts(space, {own}, recipient, real);
      made = {text: (hidden.on ? ASK_HIDE_NOTE : "") + hidden.parts.own, hidden, said: hidden.parts.own};
    } else made = make(real);
    box.value = made.text;
    const open = !!hideAt.querySelector("details")?.open;
    hideAt.replaceChildren(aiHideRow(space, {hidden: made.hidden, text: made.said, open, again: () => { refill(); hideAt.querySelector("summary")?.focus(); }, setReal: on => { real = on; refill(); }}));
  };
  refill();
  const {select, button: copy} = aiPicker(space, box, reopen);
  if (!editable) copy.addEventListener("click", refill, true);
  const save = el("button", {class: "btn", onclick: () => use()});
  const left = aiAnswerBack(answer, says, () => made.hidden);
  const main = () => {
    const has = !!trim(answer.value);
    copy.className = "btn aicopy " + (has ? "ghost" : "primary");
    save.className = "btn " + (has ? "primary" : "ghost");
    save.textContent = cta() + (has && left() ? " anyway" : "");
  };
  answer.addEventListener("input", main);
  main();
  modal({
    center: true, title, hint,
    body: el("div", {class: "aidlg"},
      el("div", {class: "field"}, el("label", {}, "1. Copy this to your AI"),
        hideAt,
        folded ? el("div", {class: "hint"}, folded + (folded === 1 ? " folded or pasted note left out" : " folded or pasted notes left out")) : null,
        ...notes,
        el("div", {class: "aibar"}, el("span", {class: "hint"}, "Your AI"), select, copy),
        el("details", {class: "aifold"}, el("summary", {}, "Read the prompt: a name may be missed"), box,
          promptNote ? el("div", {class: "hint"}, promptNote) : null,
          editPrompt ? el("button", {class: "btn sm ghost", onclick: editPrompt}, "Change the standard prompt") : null),
        ...folds),
      el("div", {class: "field"}, el("label", {}, "2. Paste its answer here"), answer, says, ...under)),
    foot: [el("div", {style: "flex:1"}), el("button", {class: "btn ghost", onclick: close}, closeLabel), save],
  });
  return {refill, main};
}
