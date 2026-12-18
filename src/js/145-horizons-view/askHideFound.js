/* People and organisations the text itself says are so, who may have no page
   here: tagged [[p/ ]] or [[o/ ]], or in an email's From and To (#345). */
function askHideFound(text) {
  const people = new Set(), orgs = new Set();
  for (const l of linksIn(String(text || ""))) {
    const m = /^([po])\/(.+)$/.exec(trim(l.split("][")[0].split("|")[0]));
    if (m) (m[1] === "p" ? people : orgs).add(trim(m[2]));
  }
  for (const [, line] of String(text || "").matchAll(/^[\s>*-]*(?:From|To|Cc|Fra|Til|Kopi|Från|Till|Von|An)\*{0,2}:\*{0,2}[ \t]*(.+)$/gm))
    for (const m of line.matchAll(/(?<![\p{L}\p{N}@./[])\p{Lu}[\p{L}'’-]+(?: \p{Lu}[\p{L}'’.-]*){1,3}/gu)) people.add(m[0]);
  return {people: [...people], orgs: [...orgs]};
}
