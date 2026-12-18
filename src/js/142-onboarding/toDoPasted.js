/* A To Do list email pasted where lines go opens the import instead of
   turning into lines such as "⬜ Buy milk" and "Notes: ...". True when it
   was one. */
function toDoPasted(raw) {
  if (!raw || !/[⬜✅]/u.test(raw) || !parseToDoMail(raw).lists.length) return false;
  toDoCards(raw);
  return true;
}
