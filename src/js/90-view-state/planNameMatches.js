/* Newly created single-word people (first name only) and orgs that closely
   match an existing org (such as Acme vs Acme AS), offered in one optional
   toast after Plan it with an AI (#562). */
function planNameMatches(created) {
  const made = new Set(created || []), items = [];
  const orgCore = s => trim(String(s || "")).toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ").split(/\s+/)
    .filter(w => w && !/^(as|ab|sa|gmbh|inc|ltd|llc|aps|oy|bv|nv|co|corp|group|holding)$/.test(w)).join(" ");
  const people = allPeople().filter(p => !made.has(p));
  const orgs = allPages(p => p.startsWith(DIRS.orgs + "/") && !made.has(p));
  for (const path of created || []) {
    if (!getPage(path)) continue;
    const name = trim(pageTitle(path));
    if (!name) continue;
    if (path.startsWith(DIRS.people + "/")) {
      if (/\s/.test(name)) continue;
      const low = name.toLowerCase();
      const candidates = people.filter(p => {
        const pn = trim(personName(p)).toLowerCase();
        return pn !== low && pn.split(/\s+/)[0] === low;
      }).map(p => ({path: p, name: personName(p)}));
      items.push({kind: "person", path, name, candidates});
    } else if (path.startsWith(DIRS.orgs + "/")) {
      const low = name.toLowerCase(), core = orgCore(name), first = low.split(/\s+/)[0];
      const candidates = orgs.filter(p => {
        const on = trim(pageTitle(p)), olow = on.toLowerCase(), ocore = orgCore(on);
        if (!on || olow === low) return false;
        if (core && ocore && core === ocore) return true;
        if (olow.startsWith(low + " ") || low.startsWith(olow + " ")) return true;
        return first.length >= 3 && olow.split(/\s+/)[0] === first && (!/\s/.test(low) || !/\s/.test(olow));
      }).map(p => ({path: p, name: pageTitle(p)}));
      if (candidates.length) items.push({kind: "org", path, name, candidates});
    }
  }
  return items;
}
