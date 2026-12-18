/* A To Do list email pasted where lines go opens the import instead of
   turning into lines such as "⬜ Buy milk" and "Notes: ...". True when it
   was one. People type ✔ lists too, so the plain text email is only caught
   when its tasks are indented by two, under a list's name. */
function toDoPasted(raw) {
  if (!raw || !/[⬜✅]|^[ \u00a0\u2002]{2}[❏✔]/mu.test(raw)) return false;
  const {lists} = parseToDoMail(raw);
  if (!lists.length || (!/[⬜✅]/u.test(raw) && !lists[0].name)) return false;
  toDoCards(raw);
  return true;
}
