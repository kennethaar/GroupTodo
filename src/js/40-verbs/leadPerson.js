/* The person a line starts with, linked or a known name, and the words after
   them: "Sam send the budget" is Sam's to do, so a waiting for, and its verb
   is "send" (#557). A one-word name that is also a verb ("Mark the boxes")
   counts only before a colon. Never you. {name, rest} or null. */
function leadPerson(title) {
  const t = trim(withoutMarks(title || ""));
  let name = null, rest = "";
  const link = /^\[\[p\/([^\]]+?)(?:\]\[([^\]]*))?\]\](.*)$/su.exec(t);
  if (link) { name = trim(link[1]); rest = link[3]; }
  else {
    const low = t.toLowerCase();
    /* Longest first, so "Sam Berg" wins over "Sam"; made once per render.
       People's pages, as waitingPersonOf reads them: nameIndex reads the
       actions, which ask this. */
    const people = memo("leadPeople\u0000" + (V.space || ""), () => [...new Set(allPeople().map(personName).filter(Boolean))]
      .sort((a, b) => b.length - a.length).map(n => [n, n.toLowerCase()]));
    const hit = people.find(([n, l]) => low.startsWith(l) && /^(?:\s|:|$)/.test(t.slice(n.length)))?.[0];
    if (hit) { name = hit; rest = t.slice(hit.length); }
  }
  if (!name || isMe(name)) return null;
  const colon = /^\s*:/.test(rest);
  if (!colon && !/\s/.test(name) && VERB_LOOKUP[name.toLowerCase()]) return null;
  rest = trim(rest.replace(/^\s*:/, ""));
  return rest ? {name, rest} : null;
}
