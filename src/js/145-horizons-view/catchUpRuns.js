/* The prompts Catch up made in this area (#516 follow-up), newest first, each
   {code, refs}: kept on this device so an answer pasted after a reload, or in
   another tab, still finds what its references meant. A reference keeps its
   page and the words of its line, the block itself only in memory. With runs,
   the list is saved; without, read. */
function catchUpRuns(runs) {
  const key = "catchup.runs:" + (V.space || "");
  if (runs) {
    const plain = runs.slice(0, CATCHUP_RUNS_KEPT).map(r => ({code: r.code, from: r.from || "",
      refs: [...r.refs].map(([k, v]) => [k, {path: v.path, proj: v.proj || null, title: v.title || "", who: v.who || ""}])}));
    PREF.set(key, JSON.stringify(plain));
    CATCHUP_RUNS = {space: V.space, runs: runs.slice(0, CATCHUP_RUNS_KEPT)};
    return runs;
  }
  if (CATCHUP_RUNS.space === V.space && CATCHUP_RUNS.runs) return CATCHUP_RUNS.runs;
  try {
    const list = JSON.parse(PREF.get(key, "") || "[]").map(r => ({code: r.code, from: r.from || "", refs: new Map(r.refs)}));
    CATCHUP_RUNS = {space: V.space, runs: list};
    return list;
  } catch (_) { return []; }
}
