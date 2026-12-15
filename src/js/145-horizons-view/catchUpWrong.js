/* The messages marked Wrong message (#516 follow-up), per area: {path, title,
   day, url} of the waiting-for each was offered for. The next prompt names
   them on that line, and the same message is not offered again. With list,
   saved; without, read. */
function catchUpWrong(list) {
  const key = "catchup.wrong:" + (V.space || "");
  if (list) { PREF.set(key, JSON.stringify(list)); return list; }
  try { return JSON.parse(PREF.get(key, "") || "[]"); } catch (_) { return []; }
}
