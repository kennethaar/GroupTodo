/* What was hidden, in a dialog that hands a prompt to an AI (#345): a count
   that unfolds, and beside it the words that look like names it missed, since
   those need you. hidden: from aiHideParts; text: the hidden words, to look for
   more in; open: unfolded before; again: makes the prompt anew; setReal: this
   one prompt with the real names, never remembered. */
function aiHideRow(space, {hidden, text, open = false, again, setReal}) {
  if (!hidden.on) return el("div", {class: "aihide"}, el("span", {}, "The real names go to the AI this time."), " ",
    el("button", {class: "btn sm ghost", onclick: () => setReal(false)}, "Hide them"));
  const maybe = inSpace(space, () => askHideSuggest(text)), n = hidden.hid.length;
  const hide = w => {
    inSpace(space, () => askHideAdd(w));
    again();
    notify("“" + w + "” is on Hidden names now, for every prompt.", "info", {label: "Undo", run: () => { inSpace(space, () => askHideDrop(w)); again(); }});
  };
  const chips = words => words.map(w => el("button", {class: "fchip", onclick: () => hide(w)}, w));
  const fold = el("details", {class: "aiwho"},
    el("summary", {}, !n ? "No names found to hide" : n === 1 ? "1 name or contact detail hidden" : n + " names and contact details hidden"),
    el("div", {class: "aiwhobody"},
      ...hidden.hid.map(([t, real]) => el("div", {}, real + " → " + t)),
      maybe.length > 3 ? el("div", {class: "aimiss"}, el("span", {}, "More that may be names:"), ...chips(maybe.slice(3))) : null,
      el("div", {class: "aiwhobtns"},
        el("button", {class: "btn sm ghost", onclick: () => { closeModal(); openPage(inSpace(space, askHideEnsure)); }}, "Edit Hidden names"),
        n ? el("button", {class: "btn sm ghost", onclick: () => setReal(true)}, "Send the real names this time") : null)));
  fold.open = open;
  return el("div", {class: "aihide"}, fold,
    maybe.length ? el("div", {class: "aimiss"}, el("span", {}, maybe.length === 1 ? "Hide this too?" : "Hide these too?"), ...chips(maybe.slice(0, 3))) : null);
}
