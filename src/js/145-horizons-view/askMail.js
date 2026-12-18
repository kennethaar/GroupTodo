/* The update mail for what you ask somebody, from the note's subject and text
   as they now read: a reworded line goes as reworded. */
function askMail(name, items, area, subject, body) {
  const w = mailWords();
  return updateMail({mode: "ask", them: name, subject: subject, replyTo: emailOf(whoAmI(), area),
    greet: body.split("\n")[0],
    items: askItemsEdited(items, body, name).map(it => {
      const parts = String(it.key || "").split("\u0001"), ref = (parts[0] || Spaces.active || "") + "-" + (parts[2] || "");
      const context = it.edit ? it.edit.c : it.context || [];
      if (it.q) {
        const q = it.edit ? {subject: it.edit.s, ask: it.edit.t} : askQuestionParts(it, name);
        return {ref, kind: "question", t: q.ask || q.subject, about: q.ask ? q.subject : "", word: w.question,
          color: MAIL_COLOR.question, context};
      }
      const project = trim(it.project || "");
      const t = it.edit ? trim(it.edit.t.replace(new RegExp("\\s*\\(" + askEsc(project) + "\\)\\s*$"), "")) : askLineTitle(it, name);
      return {ref, kind: "wait", t, word: w.waitingFor, color: MAIL_COLOR.wait, context, about: project,
        meta: it.days ? w.open(it.days) : ""};
    })});
}
