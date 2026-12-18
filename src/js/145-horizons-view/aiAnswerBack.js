/* The box an AI's answer is pasted in shows the names as soon as it is there,
   so you see who is who before anything is saved (#345). A placeholder nobody
   knows is said in says, and so is a name that was not in this prompt. Names
   come back in a prompt with the real ones too. hidden: gives aiHideParts'
   latest. Gives how many placeholders are left to mend, for the button. */
function aiAnswerBack(answer, says, hidden) {
  const plain = says.textContent;
  let left = [];
  const others = new Set();   // said until they are gone from the answer, as the name is in place at once
  const put = () => {
    const now = hidden(), map = aiHideKeys(), b = askUnhide(answer.value, map, now);
    const here = new Set(now.hid.map(([t]) => t));
    if (now.on) for (const [, k, n] of answer.value.matchAll(askTokenRe())) {
      const t = "#" + k.toLowerCase() + n;
      if (map.has(t) && !here.has(t)) others.add(map.get(t));
    }
    left = b.unknown;
    const back = b.text !== answer.value;
    if (back) {
      const end = answer.value.length - answer.selectionEnd;
      answer.value = b.text;
      answer.selectionStart = answer.selectionEnd = Math.max(0, b.text.length - end);
    }
    for (const name of others) if (!answer.value.includes(name)) others.delete(name);
    says.classList.toggle("aiwarn", !!left.length || !!others.size);
    const bare = left.filter(t => t[0] !== "#");
    if (bare.length) says.textContent = bare.join(", ") + (bare.length === 1 ? " lost its #. Put the # back, or the name." : " lost their #. Put the # back, or the names.");
    else if (left.length) says.textContent = left.join(", ") + (left.length === 1 ? " is not from your prompt. Put the right name in." : " are not from your prompt. Put the right names in.");
    else if (others.size) says.textContent = (others.size === 1 ? "This name was not in this prompt, so check it: " : "These names were not in this prompt, so check them: ") + [...others].join(", ") + ".";
    else if (back) says.textContent = trim("The names are back. " + plain);
    else if (!/^The names are back/.test(says.textContent)) says.textContent = plain;
  };
  answer.addEventListener("input", put);
  put();
  return () => left.length;
}
