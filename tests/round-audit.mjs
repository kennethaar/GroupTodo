/* Every page's "Show me round", step by step, on the screen it is offered (#494):
       node tests/round-audit.mjs [width] [height] > rounds.json
   Per help topic with a hint: its view, hint and each part's selector, words,
   whether it is on screen, and where. Test #494 checks the same in the battery. */
import {openDemo, sleep} from "./browser.mjs";
import {SETUP} from "./shot-setups.mjs";
const width = +(process.argv[2] || 1280), height = +(process.argv[3] || 800);
const {evaluate, close} = await openDemo({width, height});
try {
  await sleep(1500);
  const ids = await evaluate(`Object.keys(HELP).filter(id => HELP[id].hint && HELP[id].view)`);
  const out = {};
  for (const id of ids) {
    const setup = SETUP[id] || "";
    out[id] = await evaluate(`(async () => {
      try { closeModal(); } catch (_) {}
      const t = HELP[${JSON.stringify(id)}];
      ${setup}
      if (!${JSON.stringify(!!setup)}) go(t.view, t.sub ? {sub: t.sub} : {});
      render(); await new Promise(r => setTimeout(r, 300));
      const plain = s => s.replace(/^\\?/, "");
      const want = t.round || t.legend.slice(0, 4).map(l => l[0]);
      const vis = n => { if (!n) return false; const r = n.getBoundingClientRect(), s = getComputedStyle(n);
        return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
      const steps = want.map(s => { const l = t.legend.find(l => plain(l[0]) === plain(s)); const n = l && helpFind(l[0]);
        const r = n && n.getBoundingClientRect();
        return {sel: s, words: l ? l[1] : "(no legend entry)", found: !!n, visible: vis(n), at: r ? [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] : null}; });
      return {view: state.view, sub: state.sub || null, hint: t.hint, shown: roundParts(${JSON.stringify(id)}).map(l => l[0]), steps};
    })()`);
  }
  console.log(JSON.stringify(out, null, 1));
} finally { await close(); }
