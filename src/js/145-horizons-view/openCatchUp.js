/* Catch up with an AI (#516), the first item of Empty your inboxes in the
   Weekly review: mail and meetings are collection. 1. Pick how far to look
   back and copy the prompt to an AI that reads your mail, chats and meetings;
   2. paste its answer. See the changes lists them (catchUpReview). The prompt
   itself is folded: Copy is all most need; your own Also look for and Leave
   out lines are folded until you have some (#516 follow-up). The prompt keeps
   its code, and so its references, while what it asks about is unchanged. */
function openCatchUp() {
  if (CATCHUP_DRAFT.space !== V.space) CATCHUP_DRAFT = {space: V.space, answer: "", refs: null};
  const runs = catchUpRuns(), from = catchUpSince();
  const same = (a, b) => JSON.stringify([...a].map(([k, v]) => [k, v.path, v.title || ""])) === JSON.stringify([...b].map(([k, v]) => [k, v.path, v.title || ""]));
  let src = catchUpSource(from, runs[0] ? runs[0].code : catchUpCode());
  if (!runs[0] || runs[0].from !== from || !same(runs[0].refs, src.refs)) src = catchUpSource(from);
  const run = {code: src.code, refs: src.refs, from};
  catchUpRuns([run, ...runs.filter(r => r.code !== run.code)]);
  const promptBox = el("textarea", {class: "cu-prompt-text", rows: 8, readonly: "", "aria-label": "The prompt"});
  promptBox.value = src.text;
  const answer = el("textarea", {class: "cu-answer", rows: 7, placeholder: "Paste the AI's answer here", "aria-label": "The AI's answer"});
  answer.value = CATCHUP_DRAFT.answer || catchUpDraft().answer || "";
  // Look back: since the last review by default, remembered per area.
  const pref = "catchup.back:" + (V.space || ""), now = catchUpBack(), last = dateIn(getSetting("last_review"));
  const back = el("select", {class: "cu-back", "aria-label": "Look back"},
    ...[...(last ? [["last", "Since last review, " + humanDate(last)]] : []), ["7", "7 days"], ["14", "14 days"], ["30", "30 days"],
      ...(now.startsWith("date:") ? [[now, "From " + humanDate(now.slice(5))]] : []), ["date", "From a date…"]]
      .map(([v, n]) => el("option", {value: v}, n)));
  back.value = now;
  const fromBox = el("input", {type: "date", "aria-label": "From", style: "width:auto;display:none"});
  fromBox.addEventListener("change", () => { if (fromBox.value) { PREF.set(pref, "date:" + fromBox.value); openCatchUp(); } });
  back.addEventListener("change", () => {
    if (back.value === "date") { fromBox.style.display = ""; fromBox.focus(); return; }
    PREF.set(pref, back.value);
    openCatchUp();
  });
  // Your own lines for the prompt: what else to look for, and what to leave out.
  const own = (cls, label, hint, value, save) => {
    const t = el("textarea", {class: cls, rows: 2, placeholder: hint, "aria-label": label});
    t.value = value;
    const put = () => { save(t.value); promptBox.value = catchUpSource(from, run.code).text; };
    t.addEventListener("input", put);
    t.addEventListener("change", put);
    return el("label", {class: "cu-field"}, label, t);
  };
  const learned = el("details", {class: "cu-learned"}, el("summary", {}, "Also look for, leave out…"),
    own("cu-also", "Also look for", "One per line, such as: Webinars I gave", catchUpAlso(), v => catchUpAlso(v)),
    own("cu-leave", "Leave out", "One per line, such as: automatic replies", catchUpLeave(), v => catchUpLeave(v)));
  learned.open = !!(trim(catchUpAlso()) || trim(catchUpLeave()));
  const {select: ai, button: copy} = aiPicker(V.space, promptBox, openCatchUp);
  copy.addEventListener("click", () => setTimeout(() => answer.focus(), 0));
  const see = el("button", {class: "btn", type: "button", onclick: () => {
    const kept = CATCHUP_DRAFT.kept;
    if (kept && kept.raw === answer.value) { catchUpReview(kept.rows); return; }
    const saved = catchUpDraft();
    const res = catchUpRead(answer.value, ai.value ? planAiName(ai.value) : "The AI");
    if (res.error) { notify(res.error, "warn"); answer.focus(); return; }
    if (!res.rows.length) {
      notify("Nothing new found.", "info");
      catchUpTick(true);
      CATCHUP_DRAFT = {space: V.space, answer: "", refs: null};
      catchUpDraft(null);
      closeModal();
      return;
    }
    // The choices made before a reload, back on the same answer's changes.
    if (saved.answer === answer.value && Array.isArray(saved.choices) && saved.choices.length === res.rows.length)
      res.rows.forEach((r, i) => Object.assign(r, saved.choices[i]));
    CATCHUP_DRAFT.kept = {raw: answer.value, rows: res.rows};
    catchUpReview(res.rows);
  }}, "See the changes");
  // The main button is the next thing to do: Copy, then, with an answer pasted, See the changes.
  const main = () => {
    const has = !!trim(answer.value);
    CATCHUP_DRAFT.answer = answer.value;
    const d = catchUpDraft();
    if (d.answer !== answer.value) catchUpDraft({answer: answer.value, choices: null});
    see.className = "btn " + (has ? "primary" : "ghost");
    copy.className = "btn " + (has ? "ghost" : "primary");
  };
  answer.addEventListener("input", main);
  main();
  modal({
    center: true, title: "Catch up with an AI",
    body: el("div", {class: "cu"},
      el("h3", {}, "1. Copy the prompt to an AI that reads your mail and meetings"),
      el("div", {class: "cu-bar"}, el("span", {class: "cu-pair"}, el("span", {class: "hint"}, "Look back"), back, fromBox),
        el("span", {class: "cu-pair"}, el("span", {class: "hint"}, "AI"), ai), copy),
      el("p", {class: "hint"}, "It looks for answers to what you wait for, what you have done, and new tasks."),
      learned,
      el("details", {class: "cu-prompt"}, el("summary", {}, "Show the prompt"), promptBox),
      el("h3", {}, "2. Paste its answer"), answer),
    foot: [el("button", {class: "btn ghost", onclick: closeModal}, "Close"), el("div", {style: "flex:1"}), see],
  });
}
