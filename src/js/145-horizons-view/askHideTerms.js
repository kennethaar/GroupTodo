/* Every way the people and organisations here are written, for askHide, the
   longest first: {re, kind, real}. real is the name on their page; the short
   forms are first, middle and last names, aliases and an organisation without
   its AS or GmbH. A short form that could be two people is a name of its own:
   hidden, and nobody in particular. found: those the text itself names
   (askHideFound).
   Only a whole word is a hit, or its genitive: "Haugens". A one-word name is
   matched with its capital, or in capitals, so a person called Per, Even or
   Ask leaves "per", "even" and "ask" alone. A longer name is a name in any
   case, also as a file is named: "lars_haugen". An organisation of five letters
   or more takes the rest of a compound with it: "Orbixavtalen". */
function askHideTerms(recipient = "", found = {people: [], orgs: []}) {
  const people = new Map(), orgs = new Map();   // real -> its aliases
  const aliases = path => String(getPage(path)?.props?.aliases || "").split(",").map(a => trim(plainTitle(a))).filter(a => a.length > 1);
  for (const r of personOrgIndex().values()) {
    people.set(r.name, r.bare !== r.name ? [r.bare] : []);
    for (const o of r.orgs) if (!isCircleOrg(o)) orgs.set(o, []);
  }
  eachVisibleSpace(() => {
    for (const p of allPeople()) people.set(personName(p), [...(people.get(personName(p)) || []), ...aliases(p)]);
    for (const p of allPages(q => pageKind(q) === "org")) orgs.set(baseName(p), [...(orgs.get(baseName(p)) || []), ...aliases(p)]);
  });
  for (const n of [trim(recipient), whoAmI() || "", ...found.people]) if (n && !people.has(n) && !orgs.has(n)) people.set(n, []);
  for (const o of found.orgs) if (!orgs.has(o)) orgs.set(o, []);
  const full = [], forms = new Map();
  const form = (words, kind, real) => {
    const k = words.toLowerCase(), had = forms.get(k);
    forms.set(k, had && !(had.real === real || kind === "person" && samePerson(had.real, real)) ? {words, kind, real: words} : {words, kind, real});
  };
  for (const [n, also] of people) {
    full.push({words: n, kind: "person", real: n});
    const w = personBareName(n).split(/\s+/);
    for (const a of also) form(a, "person", n);
    // "von" and "de" are no name on their own, nor is "The".
    if (w.length > 1) for (const part of w) if (!ASK_HIDE_SMALL.has(part.toLowerCase()) && /^\p{Lu}[\p{L}'’-]+$/u.test(part)) form(part, "person", n);
  }
  // The person asked keeps their first name whoever else shares it.
  const rf = trim(recipient).split(/\s+/)[0];
  if (rf && rf !== trim(recipient)) forms.set(rf.toLowerCase(), {words: rf, kind: "person", real: trim(recipient)});
  for (const [o, also] of orgs) {
    full.push({words: o, kind: "org", real: o});
    const bare = trim(o.replace(/[\s,]+(?:ASA?|A\/S|ApS|AB|Oy|GmbH(?: & Co\.? KG)?|AG|KG|SE|e\.\s?V\.|Ltd\.?|Inc\.?|LLC|B\.?V\.?)$/, ""));
    for (const a of [...also, ...(bare.length > 1 && bare !== o ? [bare] : [])]) form(a, "org", o);
  }
  for (const n of askHideNames()) full.push({words: n, kind: "name", real: n});
  const taken = new Set(full.map(t => t.words.toLowerCase()));
  const all = [...full, ...[...forms.values()].filter(t => !taken.has(t.words.toLowerCase()))].sort((a, b) => b.words.length - a.words.length);
  const known = new Set(all.map(t => t.words));
  const L = "\\p{L}\\p{N}", cap = w => w[0] + w.slice(1).toLowerCase();
  return all.map(({words, kind, real}) => {
    const many = /\s/.test(words), cases = [words, ...(words.length > 2 ? [words.toUpperCase(), ...(words === words.toUpperCase() ? [cap(words)] : [])] : [])];
    const body = many ? words.split(/\s+/).map(askEsc).join("[\\s_-]+") : "(?:" + [...new Set(cases)].map(askEsc).join("|") + ")";
    const end = !many && kind !== "person" && words.length > 4 ? "\\p{Ll}*(?![" + L + "])" : known.has(words + "s") ? "(?![" + L + "])" : "(?=s?(?![" + L + "]))";
    return {re: new RegExp("(?<![" + L + "])" + body + end, many ? "giu" : "gu"), kind, real};
  });
}
