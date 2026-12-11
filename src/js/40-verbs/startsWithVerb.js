function startsWithVerb(title) {
  // "Sam send the budget": the verb is the word after the person (#557).
  const lead = leadPerson(title);
  const m = /^\s*([\p{L}\p{M}\-]+)/u.exec(lead ? lead.rest : withoutMarks(title));
  if (!m) return false;
  return !!VERB_LOOKUP[m[1].toLowerCase()];
}
