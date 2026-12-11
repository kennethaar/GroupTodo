function parsePlanAnswer(raw) {
  const plans = [];
  let cur = {name: "", fields: [], actions: []}, last = null;
  const finish = () => {
    cur.name = trim(cur.name.replace(/^\[\[(?:\d\/)?(.*?)\]\]$/, "$1").replace(/^\[(.*)\]$/, "$1").replace(/:$/, ""));
    for (const f of cur.fields) cur.actions.push(...f.actions);
    if (cur.name || cur.fields.length || cur.actions.length) plans.push(cur);
    cur = {name: "", fields: [], actions: []};
    last = null;
  };
  const action = t => {
    const m = /^(TODO|DOING|NOW|LATER|WAITING|WAIT)\b[:\s]*(.*)$/.exec(t);
    if (!m) return false;
    const state = PLAN_STATE[m[1]];
    last = {state, title: state === "WAIT" ? trim(m[2]).replace(/^for\s+/i, "") : trim(m[2]), props: {}};
    (cur.fields.length && cur.fields[cur.fields.length - 1].key === "decide"
      ? cur.fields[cur.fields.length - 1].actions : cur.actions).push(last);
    return true;
  };
  const src = String(raw || "").replace(/\r\n?/g, "\n");
  const blocks = [...src.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map(m => m[1]);
  const text = blocks.length ? blocks.join("\n\n") : src;
  for (const line of text.split("\n")) {
    if (/^\s*```/.test(line)) continue;
    const t = trim(line.replace(/^\s*(?:[-*+•]\s+)+/, "").replace(/\*\*/g, "").replace(/^\*([^*\n]+)\*(?=:)/, "$1"));
    if (!t || /^[-_*]{3,}$/.test(t)) continue;
    const prop = /^([A-Za-z][\w-]*)::\s*(.*)$/.exec(t);
    if (prop) {
      const d = dateIn(prop[2]);
      if (last && d && /^(DEADLINE|SCHEDULED)$/i.test(prop[1])) last.props[prop[1].toUpperCase()] = "[[" + d + "]]";
      continue;
    }
    if (action(t)) continue;
    last = null;
    const f = /^\[?(stakeholders|purpose|vision|decide|project name)\]?([^:]*:)\s*(.*)$/i.exec(t);
    if (f) {
      const key = f[1].toLowerCase(), value = trim(f[3]);
      if (key === "project name") {
        if (cur.fields.length || cur.actions.length) finish();
        if (value) cur.name = value;
        continue;
      }
      if (key === "stakeholders" && cur.fields.some(x => x.key === "stakeholders")) finish();
      cur.fields.push({key, label: trim(t.slice(0, t.length - f[3].length)), value: "", actions: []});
      if (!(key === "decide" && action(value))) cur.fields[cur.fields.length - 1].value = value;
      continue;
    }
    const isTopLevel = !/^\s+/.test(line);
    const isProjLink = /^\[\[[0123-]\/[^\]]+\]\]$/.test(t);
    if ((isTopLevel || isProjLink) && (cur.fields.length || cur.actions.length)) finish();
    if (!cur.name && !cur.fields.length) cur.name = t.replace(/^#+\s*/, "");
  }
  finish();
  return plans.length ? {...plans[0], plans} : {name: "", fields: [], actions: [], plans: []};
}
