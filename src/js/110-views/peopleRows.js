/* ============================================================
   PEOPLE -- who owes you first (#509)
   ============================================================ */
function peopleRows() {
  return memo("peopleRows", () => {
    const me = whoAmI();
    const rows = new Map();
    const add = (name, space) => {
      if (!trim(name)) return null;
      const k = slugPerson(name);
      if (!rows.has(k)) rows.set(k, {name, spaces: new Set(), aliases: new Set(), member: false, me: samePerson(name, me)});
      const r = rows.get(k);
      if (space) r.spaces.add(space);
      return r;
    };
    if (me) add(me).member = true;
    acrossSpaces(() => {
      for (const p of allPeople()) {
        const r = add(personName(p), V.space);
        for (const a of pageAliases(p)) r.aliases.add(a);
        if (isMemberPage(p)) r.member = true;
        if (isHouseholdPage(p)) r.household = true;
      }
      for (const m of members()) add(m.name, V.space).member = true;
      return [];
    });
    for (const a of leafActions()) if (a.assignee) add(a.assignee, a.space);

    const owedMap = new Map();
    for (const a of waitingRows()) for (const who of waitsOn(a)) {
      const k = slugPerson(who);
      if (!owedMap.has(k)) owedMap.set(k, []);
      owedMap.get(k).push(a);
    }

    const ment = personMentions();
    for (const r of rows.values()) {
      const k = slugPerson(r.name);
      r.open = openActionsOf(r.name);
      r.late = r.open.filter(a => isLate(a.block)).length;
      const owed = r.me ? [] : (owedMap.get(k) || []).slice().sort((x, y) => (waitAgeDays(y) || 0) - (waitAgeDays(x) || 0));
      r.owed = owed;
      r.owes = owed.length;
      r.oldest = owed.length ? Math.max(0, ...owed.map(a => waitAgeDays(a) || 0)) : 0;
      r.waitLate = owed.some(isWaitLate);
      r.topOwed = owed.length ? plainTitle(owed[0].title || owed[0].block?.title || "") : "";
      r.toRaise = r.me ? 0 : askingAbout(r.name).filter(a => a.state !== "WAIT" && !r.open.some(o => o.block === a.block)).length;
      r.seen = r.me ? "here now" : (r.member ? (lastSeenOf(r.name) ? "last seen " + lastSeenOf(r.name) : "not seen yet") : "outside the area");
      r.mentions = ment.get(k) || 0;
    }

    // #509 Default sort: who owes you longest first, then open work, then A-Z.
    return Array.from(rows.values()).sort((a, b) =>
      ((b.owes > 0) - (a.owes > 0))
      || (b.oldest - a.oldest)
      || (b.waitLate - a.waitLate)
      || (b.owes - a.owes)
      || ((b.open.length + b.toRaise) - (a.open.length + a.toRaise))
      || a.name.localeCompare(b.name));
  });
}
