/* The regression battery: does the app still do what it did?

       node tests/run.mjs            every test
       node tests/run.mjs parse      only tests whose name has "parse" in it

   It rebuilds docs/demo.html from grouptodo.html, opens it in a headless Edge
   (or Chrome) with a throwaway profile, waits for the app to finish starting,
   and runs tests/battery.js inside the page, where every app function is in
   reach. The demo keeps its vault in memory, so nothing here can touch a real
   vault. Exit code 0 when everything passed, 1 otherwise. See browser.mjs for
   how the browser is found and started.

   Needs Node 22+ (built-in fetch and WebSocket) and Python for the demo build. */
import {existsSync, readFileSync, readdirSync} from "node:fs";
import {dirname, join} from "node:path";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {openDemo, ROOT} from "./browser.mjs";
import {cliTest} from "./cli-test.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const only = process.argv[2] || "";

let exitCode = 1;
let app = null;
try {
  app = await openDemo();
  const {evaluate, pageErrors, cdp, on} = app;
  /* A person's click, for the one thing a test's .click() cannot do: open a
     tab (#546, GroupToDo-PdfText.html). The browser blocks a pop-up that no
     real click asked for, so a test calls gtdRealClick('{"x":..,"y":..}') and
     the click comes in through the mouse, as a person's would. */
  await cdp("Runtime.addBinding", {name: "gtdRealClick"});
  on("Runtime.bindingCalled", async p => {
    if (p.name !== "gtdRealClick") return;
    const {x, y} = JSON.parse(p.payload);
    for (const type of ["mousePressed", "mouseReleased"])
      await cdp("Input.dispatchMouseEvent", {type, x, y, button: "left", clickCount: 1});
  });
  const bootErrors = pageErrors.splice(0);

  const battery = readFileSync(join(HERE, "battery.js"), "utf-8");
  const version = await evaluate("APP_VERSION");
  const results = await evaluate(battery + `\n;GTD_TEST.run(${JSON.stringify(only)})`);
  if (!only || "changelog".includes(only.toLowerCase())) {
    const log = readFileSync(join(ROOT, "CHANGELOG.md"), "utf-8");
    const top = (/^## (\d+\.\d+\.\d+)/m.exec(log) || [])[1];
    results.unshift(top === version
      ? {name: "CHANGELOG.md starts with this version", ok: true}
      : {name: "CHANGELOG.md starts with this version", ok: false,
         error: `APP_VERSION is ${version}, the newest CHANGELOG.md entry is ${top || "missing"}`});
  }
  /* Every screen the help shows a picture of has one, and no picture is left
     over from a topic that went. tests/screenshots.mjs makes them. */
  /* The service worker runs in no page, so it is run here, in a sandbox with a
     network that never answers and a kept copy of the app. */
  const swTest = "#228 the service worker opens its kept copy when the network hangs";
  if (!only || swTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await serviceWorkerTest(swTest));
  }
  /* The importer is its own page; its pure half is run here. */
  const importTest = "#288 the importer asks what PR/A, &/, #/, @, a first-line #tag and status:: mean, and writes into the area";
  if (!only || importTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await importerTest(importTest));
  }
  /* The exporter is its own page too (#543); its pure half is run here. */
  const exportTest = "#543 the exporter writes an .odp: text, clicks, transitions, hidden slides, notes and its font, in a valid zip";
  if (!only || exportTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await exporterTest(exportTest));
  }
  const pptxTest = "#543 the exporter writes a .pptx: text, clicks, transitions, hidden slides, notes and its font, in a valid zip";
  if (!only || pptxTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await pptxExportTest(pptxTest));
  }
  /* A browser names a saved page after its title: "GroupToDo Exporter" was
     saved as GroupToDo Exporter.html, which the app does not look for. */
  const titleTest = "#573 a page beside the app is titled its own file name, so Save page keeps the name";
  if (!only || titleTest.toLowerCase().includes(only.toLowerCase())) {
    const bad = ["GroupToDo-Exporter.html", "GroupToDo-Importer.html", "GroupToDo-PdfText.html", "GroupToDo-PdfRead.html"]
      .map(f => [f, (readFileSync(join(ROOT, f), "utf8").match(/<title>([^<]*)<\/title>/) || [])[1]])
      .filter(([f, t]) => t !== f.replace(/\.html$/, ""));
    results.push(bad.length ? {name: titleTest, ok: false, error: bad.map(([f, t]) => f + " is titled " + JSON.stringify(t)).join("; ")} : {name: titleTest, ok: true});
  }
  const serveTest = "#228 serve.py answers an unchanged app with 304, and gzips it";
  if (!only || serveTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await serveCacheTest(serveTest));
  }
  /* The command line runs the same app code with no browser at all. */
  const cliName = "the command line reads, writes, renames and restores, and never shows what is private";
  if (!only || cliName.toLowerCase().includes(only.toLowerCase())) results.push(cliTest(cliName));
  const serveLogTest = "#355 serve.py starts with a box, logs to a file of at most 500 lines, and never shows a calendar link in full";
  if (!only || serveLogTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await serveLogTestRun(serveLogTest));
  }
  const serveFolderTest = "#357 serve.py keeps several folders, one per area, asks for one at start-up, and remembers them";
  if (!only || serveFolderTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await serveFolderTestRun(serveFolderTest));
  }

  const stripTest = "#259 the build takes out comments and indentation and nothing else";
  if (!only || stripTest.toLowerCase().includes(only.toLowerCase())) {
    results.push(await stripBuildTest(stripTest));
  }

  /* Examples are made up. The real names they replaced are kept out by their
     hashes, so this test does not repeat them (#286). */
  const namesTest = "#286 examples use made-up names and work, not real ones";
  if (!only || namesTest.toLowerCase().includes(only.toLowerCase())) {
    const BANNED = new Set(["b8f46005bc568403", "c0f2eda8a1fb7fb0", "078b217927e73bc4", "c4c4e84c9bc3137d",
      "95a7d3389112ab19", "a7843d403be47ee2", "3436d74d54ce795a", "c5668d09aed9281b", "dc60c1479f41fcfd",
      "981c7e6b7f4e65cd", "97315cbd8688e5d9", "e6b8083ba1fd0b4f", "9a11dc7a235cdc26", "f06f9ef3650cf04e",
      "9b57b544cc50ae5c"]);
    const hash = w => createHash("sha256").update(w).digest("hex").slice(0, 16);
    const hits = [];
    const files = execFileSync("git", ["ls-files"], {cwd: ROOT, encoding: "utf-8"}).split("\n")
      .filter(f => /\.(html|js|mjs|md|txt|css|py|json|svg)$/.test(f));
    for (const f of files) {
      if (!existsSync(join(ROOT, f))) continue;
      const words = readFileSync(join(ROOT, f), "utf-8").toLowerCase().match(/\p{L}+/gu) || [];
      for (let i = 0; i < words.length; i++)
        if (BANNED.has(hash(words[i])) || (i && BANNED.has(hash(words[i - 1] + " " + words[i])))) {
          hits.push(f + " (word " + (i + 1) + ")");
          break;
        }
    }
    results.push(!hits.length ? {name: namesTest, ok: true}
      : {name: namesTest, ok: false, error: "a real name or project is back in: " + hits.join(", ")});
  }

  const shotsTest = "#171 every help screenshot is in docs/help, and none is left over";
  if (!only || shotsTest.toLowerCase().includes(only.toLowerCase())) {
    const want = await evaluate("Object.keys(HELP).filter(id => HELP[id].shot)");
    const dir = join(ROOT, "docs", "help");
    const have = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith(".jpg")).map(f => f.slice(0, -4)) : [];
    const missing = want.filter(id => !have.includes(id)), extra = have.filter(id => !want.includes(id));
    results.push(!missing.length && !extra.length
      ? {name: shotsTest, ok: true}
      : {name: shotsTest, ok: false,
         error: (missing.length ? "missing: " + missing.join(", ") + ". " : "") +
                (extra.length ? "no topic for: " + extra.join(", ") + ". " : "") + "Run node tests/screenshots.mjs"});
  }

  /* ---------- report ---------- */
  console.log(`\nGroupToDo v${version} - ${results.length} tests\n`);
  let failed = 0;
  for (const r of results) {
    if (r.skipped) console.log("  skip  " + r.name + "  (slow: run it by name)");
    else if (r.ok) console.log("  ok    " + r.name);
    else { failed++; console.log("  FAIL  " + r.name + "\n          " + String(r.error).replace(/\n/g, "\n          ")); }
  }
  // The slowest tests, to mark as SLOW in tests/battery.js when they hold up the run.
  const slow = results.filter(r => r.ms >= 5000).sort((a, b) => b.ms - a.ms);
  if (slow.length) console.log("\n  slow (5 s or more):\n" + slow.map(r => "    " + (r.ms / 1000).toFixed(1) + " s  " + r.name).join("\n"));
  for (const [when, list] of [["while starting", bootErrors], ["during the tests", pageErrors]]) {
    if (!list.length) continue;
    failed++;
    console.log(`\n  FAIL  uncaught errors ${when}:`);
    for (const e of list) console.log("          " + String(e).split("\n")[0]);
  }
  console.log(`\n${results.length - results.filter(r => !r.ok).length} passed, ${failed} failed`);
  exitCode = failed ? 1 : 0;
} catch (e) {
  console.error(e.message || e);
} finally {
  if (app) await app.close();
}
process.exit(exitCode);

async function serviceWorkerTest(name) {
  const {runInNewContext} = await import("node:vm");
  const listeners = {};
  const kept = new Response("kept copy");
  let waited = null;
  const self = {
    location: new URL("http://host/app/sw.js"),
    addEventListener: (type, fn) => { listeners[type] = fn; },
    skipWaiting: async () => {}, clients: {claim: async () => {}},
  };
  const caches = {
    match: async () => kept.clone(),
    open: async () => ({put: async () => {}, add: async () => {}}),
    keys: async () => [],
  };
  const timers = [];
  const sandbox = {self, caches, URL, Response, Promise,
    fetch: () => new Promise(() => {}),                          // a network that never answers
    setTimeout: (fn, ms, ...a) => { timers.push(ms); return setTimeout(fn, Math.min(ms, 50), ...a); }};
  try {
    runInNewContext(readFileSync(join(ROOT, "sw.js"), "utf-8"), sandbox);
    let answer = null;
    listeners.fetch({
      request: {url: "http://host/app/grouptodo.html", method: "GET", mode: "navigate"},
      respondWith: p => { answer = p; },
      waitUntil: p => { waited = p; },
    });
    if (!answer) return {name, ok: false, error: "the worker did not answer the app's own page"};
    const r = await Promise.race([answer, new Promise(res => setTimeout(res, 2000, null))]);
    if (!r) return {name, ok: false, error: "still waiting for the network after 2 s (sandbox time)"};
    if (await r.text() !== "kept copy") return {name, ok: false, error: "answered with something other than the kept copy"};
    if (!timers.some(ms => ms >= 1000 && ms <= 5000)) return {name, ok: false, error: "no 1-5 s limit on the network: " + timers.join(", ")};
    if (!waited) return {name, ok: false, error: "the download is not kept alive to update the copy"};
    return {name, ok: true};
  } catch (e) { return {name, ok: false, error: String(e && e.stack || e)}; }
}

/* A zip read back the way any unzip does: the central directory, then each
   entry, its checksum checked. Throws on a bad one. */
function readZip(chunks, zlib) {
  const zip = Buffer.concat(chunks.map(c => Buffer.from(c)));
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  const count = zip.readUInt16LE(end + 10);
  let at = zip.readUInt32LE(end + 16);
  const files = new Map(), order = [];
  for (let i = 0; i < count; i++) {
    const method = zip.readUInt16LE(at + 10), crc = zip.readUInt32LE(at + 16), size = zip.readUInt32LE(at + 20);
    const nameLen = zip.readUInt16LE(at + 28), off = zip.readUInt32LE(at + 42);
    const fname = zip.toString("utf-8", at + 46, at + 46 + nameLen);
    const start = off + 30 + zip.readUInt16LE(off + 26) + zip.readUInt16LE(off + 28);
    const data = zip.subarray(start, start + size);
    const raw = method === 8 ? zlib.inflateRawSync(data) : data;
    if (zlib.crc32 && zlib.crc32(raw) !== crc) throw new Error(fname + ": its checksum is wrong");
    files.set(fname, {raw, method}); order.push(fname);
    at += 46 + nameLen + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  }
  return {files, order};
}

/* The exporter's pure half, loaded without a page, and a small talk for it:
   a title slide, two clicks with a bullet that comes and dims and a box,
   into a bullet's lines, and a hidden slide. */
async function exporterParts(file) {
  const {runInNewContext} = await import("node:vm");
  const zlib = await import("node:zlib");
  const page = readFileSync(file, "utf-8");
  const src = page.split("<script>")[1].split("/* ---------- the page")[0] + ";this.E = {odpBytes, pptxBytes: typeof pptxBytes === 'function' ? pptxBytes : null};";
  const box = {TextEncoder, Uint8Array, Uint32Array, Uint16Array, DataView, ArrayBuffer, Date};
  runInNewContext(src, box);
  const noto = JSON.parse(page.match(/const NOTO = (\{[\s\S]*?\});/)[1]);
  const fonts = Object.fromEntries(Object.entries(noto).map(([k, v]) => [k, new Uint8Array(zlib.inflateRawSync(Buffer.from(v, "base64")))]));
  const run = (s, more = {}) => ({s, b: false, i: false, u: false, st: false, c: "#ffffff", ca: 1, px: 54, f: "", bg: null, ...more});
  const text = (s, show, more = {}) => ({t: "text", part: "b1", x: 100, y: 100, w: 600, h: 70, align: "start", lh: 70, list: null, rot: 0, paras: [[run(s)]], show, ...more});
  const deck = {title: "A talk", w: 1920, h: 1080, font: "Noto Sans", bg: "rgb(0, 0, 0)", ink: "rgb(255, 255, 255)", pics: [], left: 2, broken: 0, slides: [
    {title: "A talk", move: "", hidden: false, clicks: 0, notes: "", missing: 0, shapes: [text("A talk", [1])]},
    {title: "Points", move: "rise", hidden: false, clicks: 2, notes: "Say it plainly.", missing: 1, shapes: [
      text("Points", [1, 1, 1]),
      text("First & <one>", [0, 1, 0.4], {list: {ch: "•", ind: 59, c: "#ffffff", px: 54}}),
      {t: "rect", part: "b2", x: 10, y: 10, w: 300, h: 200, fill: {c: "#2f6bc4", a: 1}, grad: null, r: 8, poly: null, line: null, show: [0, 0, 1]}]},
    {title: "Inside", move: "zoomin", hidden: false, clicks: 0, notes: "", missing: 0, shapes: [text("Inside", [1])]},
    {title: "Back up", move: "down", hidden: true, clicks: 0, notes: "", missing: 0, shapes: [text("Back up", [1])]}]};
  const deflate = async b => new Uint8Array(zlib.deflateRawSync(b));
  const b64 = s => new Uint8Array(Buffer.from(s, "base64"));
  return {E: box.E, zlib, fonts, deck, deflate, b64};
}

async function exporterTest(name, file = join(ROOT, "GroupToDo-Exporter.html")) {
  try {
    const {E, zlib, fonts, deck, deflate, b64} = await exporterParts(file);
    if (!fonts["NotoSans-Regular.ttf"] || !fonts["NotoSans-Bold.ttf"]) return {name, ok: false, error: "Noto Sans regular and bold are not in the page"};
    const {chunks, report} = await E.odpBytes(deck, fonts, b64, deflate);
    const {files, order} = readZip(chunks, zlib);
    if (order[0] !== "mimetype" || files.get("mimetype").method !== 0 || files.get("mimetype").raw.toString() !== "application/vnd.oasis.opendocument.presentation")
      return {name, ok: false, error: "ODF wants mimetype first, stored as it is; got " + order[0]};
    const content = files.get("content.xml")?.raw.toString() || "", styles = files.get("styles.xml")?.raw.toString() || "";
    const manifest = files.get("META-INF/manifest.xml")?.raw.toString() || "";
    const want = [
      [content, "First &amp; &lt;one&gt;", "words are written safely"],
      [content, 'text:bullet-char="•"', "a bullet keeps its bullet"],
      [content, 'presentation:preset-id="ooo-entrance-fade-in"', "a bullet fades in on its click"],
      [content, 'presentation:preset-id="ooo-emphasis-transparency"', "the one before is dimmed on the next click"],
      [content, 'smil:attributeName="opacity" smil:to="0.4"', "dimmed as far as the talk dims it"],
      [content, 'smil:type="pushWipe" smil:subtype="fromBottom"', "the next slide comes up from below (Push)"],
      [content, 'smil:type="irisWipe"', "into a bullet's lines, the nearest Impress has: Box"],
      [content, 'presentation:visibility="hidden"', "a hidden slide is hidden in Impress"],
      [content, "Say it plainly.", "the slide's notes are its speaker notes"],
      [content, "was not found", "a picture not found is said in that slide's notes"],
      [content, 'style:font-name="Noto Sans"', "the words are in Noto Sans"],
      [content, 'svg:font-face-uri xlink:href="Fonts/NotoSans-Regular.ttf"', "Noto Sans is carried in the file"],
      [styles, 'fo:page-width="28cm"', "a 16:9 page"],
      [styles, 'draw:fill-color="#000000"', "the slide's background is on the master slide"],
      [manifest, 'manifest:full-path="Fonts/NotoSans-Bold.ttf"', "the font files are listed"],
    ];
    for (const [hay, needle, what] of want) if (!hay.includes(needle)) return {name, ok: false, error: what + ": no " + needle};
    if (!files.has("Fonts/NotoSans-Regular.ttf") || !files.has("Fonts/NotoSans-Bold.ttf")) return {name, ok: false, error: "the font files are not in the zip"};
    const clicks = content.split('<anim:par smil:begin="next">').length - 1;
    if (clicks !== 2) return {name, ok: false, error: "the slide with two clicks has " + clicks};
    if (!report.some(r => /2 hidden bullets/.test(r)) || !report.some(r => /Slide 2: a picture not found/.test(r)))
      return {name, ok: false, error: "the report after saving says " + JSON.stringify(report)};
    return {name, ok: true};
  } catch (e) { return {name, ok: false, error: String(e && e.stack || e)}; }
}

async function pptxExportTest(name, file = join(ROOT, "GroupToDo-Exporter.html")) {
  try {
    const {E, zlib, fonts, deck, deflate, b64} = await exporterParts(file);
    if (!E.pptxBytes) return {name, ok: false, error: "the exporter has no pptxBytes"};
    const {chunks, report} = await E.pptxBytes(deck, fonts, b64, deflate);
    const {files} = readZip(chunks, zlib);
    const get = n => files.get(n)?.raw.toString() || "";
    const types = get("[Content_Types].xml"), pres = get("ppt/presentation.xml");
    const s2 = get("ppt/slides/slide2.xml"), s3 = get("ppt/slides/slide3.xml"), s4 = get("ppt/slides/slide4.xml");
    const notes = [...files.keys()].filter(n => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(n)).map(get).join("");
    for (const part of ["[Content_Types].xml", "_rels/.rels", "ppt/presentation.xml", "ppt/_rels/presentation.xml.rels", "ppt/slideMasters/slideMaster1.xml",
      "ppt/slideLayouts/slideLayout1.xml", "ppt/theme/theme1.xml", "ppt/notesMasters/notesMaster1.xml", "ppt/slides/slide1.xml", "ppt/slides/_rels/slide1.xml.rels"])
      if (!files.has(part)) return {name, ok: false, error: "a .pptx needs " + part};
    const want = [
      [types, "application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml", "the main part is a presentation"],
      [pres, 'cx="12192000" cy="6858000"', "a 16:9 slide"],
      [(pres.match(/<p:sldId /g) || []).length === 4 ? "4" : "", "4", "four slides"],
      [s2, "First &amp; &lt;one&gt;", "words are written safely"],
      [s2, '<a:buChar char="•"/>', "a bullet keeps its bullet"],
      [s2, 'presetClass="entr"', "a bullet fades in on its click"],
      [s2, 'filter="fade"', "by fading"],
      [s2, 'presetClass="emph"', "the one before is dimmed on the next click"],
      [s2, '<p:strVal val="0.4"/>', "dimmed as far as the talk dims it"],
      [s2, '<p:push dir="u"/>', "the next slide comes up from below (Push)"],
      [s3, '<p:zoom', "into a bullet's lines, the nearest PowerPoint has: Zoom"],
      [s4, 'show="0"', "a hidden slide is hidden in PowerPoint"],
      [notes, "Say it plainly.", "the slide's notes are its speaker notes"],
      [notes, "was not found", "a picture not found is said in that slide's notes"],
      [s2, 'typeface="Noto Sans"', "the words are in Noto Sans"],
      [pres, 'embedTrueTypeFonts="1"', "Noto Sans is carried in the file"],
      [pres, '<p:font typeface="Noto Sans"', "the carried font is named"],
      [types, 'Extension="fntdata"', "the font files have a type"],
    ];
    for (const [hay, needle, what] of want) if (!hay.includes(needle)) return {name, ok: false, error: what + ": no " + needle};
    const fnt = [...files.keys()].filter(n => /^ppt\/fonts\/.+\.fntdata$/.test(n));
    if (fnt.length !== 2) return {name, ok: false, error: "Noto Sans regular and bold go in the file; got " + fnt.length};
    // An embedded font is an Embedded OpenType file: its size first, its magic number at byte 34.
    const eot = files.get(fnt[0]).raw;
    if (eot.readUInt32LE(0) !== eot.length || eot.readUInt16LE(34) !== 0x504C) return {name, ok: false, error: "the font is not an Embedded OpenType file"};
    const clicks = s2.split('<p:cond delay="indefinite"/>').length - 1;
    if (clicks !== 2) return {name, ok: false, error: "the slide with two clicks has " + clicks};
    if (!report.some(r => /2 hidden bullets/.test(r)) || !report.some(r => /Slide 2: a picture not found/.test(r)))
      return {name, ok: false, error: "the report after saving says " + JSON.stringify(report)};
    return {name, ok: true};
  } catch (e) { return {name, ok: false, error: String(e && e.stack || e)}; }
}

async function importerTest(name, file = join(ROOT, "GroupToDo-Importer.html")) {
  const {runInNewContext} = await import("node:vm");
  try {
    const src = readFileSync(file, "utf-8").split("<script>")[1].split("/* ---------- the page")[0]
      .split("window.GTDImport =")[0] + ";this.G = {analyze, ruleChoices, convert, startRules, outlineFiles};";
    const box = {};
    runInNewContext(src, box);
    const G = box.G;
    const files = [
      ["pages/PR%2FA%2FNew kitchen.md", "- TODO Call [[&/Anna Berg]] @computer #Work [[#/Acme]]\n- see [[PR/X/Old shed]]"],
      ["pages/PR%2FX%2FOld shed.md", "- DONE paint"],
      ["pages/PR%2FC%2FDropped.md", "- idea"],
      ["pages/&%2FAnna Berg.md", "- hi"],
      ["pages/#%2FAcme.md", "- supplier"],
    ].map(([rel, text]) => ({rel, text, mtime: 0}));
    const a = G.analyze("logseq", files);
    // Nobody's naming is assumed: every namespace starts unanswered.
    const rules = G.startRules(G.ruleChoices(a));
    const preset = Object.entries(rules.groups).filter(([k, v]) => k && v);
    if (preset.length) return {name, ok: false, error: "chosen before the user was asked: " + JSON.stringify(preset)};
    // The user's own answers.
    Object.assign(rules.groups, {"PR/A": "1", "PR/X": "0", "PR/C": "-", "&": "p", "#": "o"});
    const out = G.convert(a, {me: "Me", area: "Work", rules, atContext: true}).files;
    const want = ["Work/pages/1/New kitchen.md", "Work/pages/0/Old shed.md", "Work/pages/-/Dropped.md",
      "Work/pages/p/Anna Berg.md", "Work/pages/o/Acme.md", "Work/pages/c/computer.md"];
    const missing = want.filter(w => !out.has(w));
    if (missing.length) return {name, ok: false, error: "missing " + missing.join(", ") + "; got " + [...out.keys()].join(", ")};
    const line = (out.get("Work/pages/1/New kitchen.md") || "");
    for (const s of ["[[p/Anna Berg]]", "[[c/computer]]", "#Work", "[[o/Acme]]", "[[0/Old shed]]", "status:: 1 = active"])
      if (!line.includes(s)) return {name, ok: false, error: "the project page lacks " + s + ":\n" + line};
    // A page says what it is with #Active on its first line, in front matter
    // or as status:: Active; each is a row the user can give a meaning.
    for (const [kind, pages] of [
      ["logseq", [["pages/Roof.md", "- #Active\n- fix it"], ["pages/Shed.md", "status:: Active\n\n- paint"],
        ["pages/Barn.md", "- one\n- a task #Active"]]],
      ["obsidian", [["Roof.md", "#Active\n\n- fix it"], ["Shed.md", "---\nstatus: Active\n---\npaint"],
        ["Barn.md", "one\n\n- a task #Active"]]]]) {
      const b = G.analyze(kind, pages.map(([rel, text]) => ({rel, text, mtime: 0})));
      const r = G.startRules(G.ruleChoices(b));
      if (!("active" in r.tags) || !("status: active" in r.tags))
        return {name, ok: false, error: kind + ": no row for #Active or status: Active; rows " + Object.keys(r.tags).join(", ")};
      r.tags.active = "1"; r.tags["status: active"] = "1";
      const got = [...G.convert(b, {me: "Me", rules: r}).files.keys()];
      for (const w of ["pages/1/Roof.md", "pages/1/Shed.md", "pages/Barn.md"])
        if (!got.includes(w)) return {name, ok: false, error: kind + ": expected " + w + "; got " + got.join(", ")};
    }
    // Every kind of page GroupToDo has can be chosen: purpose and vision are
    // one page each, so two vision pages become one, each under its old title.
    const h = G.analyze("logseq", [["pages/Why%2FMission.md", "- serve"], ["pages/Future%2F2030.md", "- bigger"],
      ["pages/Future%2F2032.md", "- calmer"], ["pages/Mail%2FQuote.md", "- hello"], ["pages/Books%2FGTD.md", "- 5 stars"]]
      .map(([rel, text]) => ({rel, text, mtime: 0})));
    const hr = G.startRules(G.ruleChoices(h));
    Object.assign(hr.groups, {Why: "h5", Future: "h4", Mail: "m", Books: "r"});
    const hf = G.convert(h, {me: "Me", rules: hr}).files;
    for (const w of ["pages/_/Purpose.md", "pages/_/Vision.md", "pages/m/Quote.md", "pages/r/GTD.md"])
      if (!hf.has(w)) return {name, ok: false, error: "expected " + w + "; got " + [...hf.keys()].join(", ")};
    // Dynalist and Workflowy export OPML: each document is a page, a folder is
    // a namespace, a checkbox or checkmark is a task, a note stays under its line.
    const opml = '<?xml version="1.0"?><opml version="2.0"><head><title>Trip</title><flavor>dynalist</flavor></head><body>' +
      '<outline text="**Plan** the trip" heading="2" _note="Line one&#xD;&#xA;Line two"><outline text="Book tickets !(2026-12-01)" checkbox="true"/>' +
      '<outline text="Pack" checkbox="true" complete="true"/><outline text="Ask [[Anna]] &amp; Bo !(2026-11-30)"/></outline></body></opml>';
    const o = G.outlineFiles([{rel: "Someday _ Maybe/Trip.opml", text: opml}, {rel: "Someday _ Maybe/Trip.txt", text: "dup"},
      {rel: "Ideas.txt", text: "- Buy milk\n    - Whole\n- Call Bo"}].map(f => ({mtime: 0, ...f})));
    if (o.origin !== "Dynalist" || o.files.length !== 2) return {name, ok: false, error: "outline files: " + o.origin + " " + o.files.map(f => f.rel)};
    const oa = G.analyze("logseq", o.files);
    const orules = G.startRules(G.ruleChoices(oa));
    orules.groups["Someday _ Maybe"] = "2";
    const oo = G.convert(oa, {me: "Me", area: "Work", rules: orules}).files;
    const trip = oo.get("Work/pages/2/Trip.md") || "";
    for (const s of ["- ## **Plan** the trip", "  Line one", "  Line two", "  - TODO Book tickets", "DEADLINE:: [[2026-12-01]]",
      "  - DONE Pack", "Ask [[Anna]] & Bo [[2026-11-30]]"])
      if (!trip.includes(s)) return {name, ok: false, error: "the OPML page lacks " + s + ":\n" + trip};
    const ideas = oo.get("Work/pages/Ideas.md") || "";
    if (!/- Buy milk\n {2}- Whole\n- Call Bo/.test(ideas)) return {name, ok: false, error: "the text outline lost its shape:\n" + ideas};
    const vision = hf.get("pages/_/Vision.md");
    if (!/type:: horizon/.test(vision) || !/^- 2030\n {2}- bigger/m.test(vision) || !/^- 2032\n {2}- calmer/m.test(vision))
      return {name, ok: false, error: "the vision page lost a source or its title:\n" + vision};
    return {name, ok: true};
  } catch (e) { return {name, ok: false, error: String(e && e.stack || e)}; }
}

async function serveCacheTest(name) {
  const {spawn} = await import("node:child_process");
  const port = 18000 + Math.floor(Math.random() * 2000);
  const py = process.platform === "win32" ? "python" : "python3";
  const {tmpdir} = await import("node:os");
  const server = spawn(py, [join(ROOT, "serve.py"), "--port", String(port), "--calendars-only",
    "--log-file", join(tmpdir(), "gtd-serve-test.log")], {stdio: "ignore"});
  const url = `http://127.0.0.1:${port}/grouptodo.html`;
  try {
    /* Plain http, not fetch: Node 24's fetch can fail an internal assert,
       outside any catch, on a connection serve.py closes. */
    const {get} = await import("node:http");
    const ask = headers => new Promise(ok => get(url, {headers, agent: false}, res => {
      res.resume(); res.on("end", () => ok(res));
    }).on("error", () => ok(null)));
    let first = null;
    for (let i = 0; i < 50 && !first; i++) if (!(first = await ask({"Accept-Encoding": "gzip"}))) await new Promise(r => setTimeout(r, 100));
    if (!first) return {name, ok: false, error: "serve.py did not start"};
    if (first.headers["content-encoding"] !== "gzip") return {name, ok: false, error: "not gzipped"};
    const tag = first.headers.etag;
    if (!tag) return {name, ok: false, error: "no ETag"};
    const again = await ask({"If-None-Match": tag});
    if (!again || again.statusCode !== 304) return {name, ok: false, error: "unchanged file answered " + (again && again.statusCode)};
    return {name, ok: true};
  } catch (e) { return {name, ok: false, error: String(e)}; }
  finally { server.kill(); }
}

/* A calendar link is a password to that calendar: the terminal and the log
   show its first 15 and last 5 characters only. Request lines go to the log,
   not the terminal; a failure shows in both. The log keeps 500 lines and one
   older file. */
async function serveLogTestRun(name) {
  const {spawn} = await import("node:child_process");
  const {mkdtempSync, writeFileSync, rmSync} = await import("node:fs");
  const {tmpdir} = await import("node:os");
  const dir = mkdtempSync(join(tmpdir(), "gtd-log-"));
  const log = join(dir, "grouptodo.log");
  writeFileSync(log, Array.from({length: 499}, (_, i) => "old line " + i + "\n").join(""));
  const port = 18000 + Math.floor(Math.random() * 2000);
  const py = process.platform === "win32" ? "python" : "python3";
  const vault = mkdtempSync(join(tmpdir(), "gtd-vault-"));
  const server = spawn(py, [join(ROOT, "serve.py"), "--port", String(port), "--vault", vault, "--log-file", log]);
  let out = "";
  server.stdout.on("data", d => out += d.toString("utf-8"));
  server.stderr.on("data", d => out += d.toString("utf-8"));
  const secret = "https://cal.example.invalid/secret-token-1234567890/calendar.ics";
  const {get} = await import("node:http");
  const ask = path => new Promise(ok => get(`http://127.0.0.1:${port}${path}`, {agent: false}, res => {
    res.resume(); res.on("end", () => ok(res));
  }).on("error", () => ok(null)));
  try {
    let up = null;
    for (let i = 0; i < 50 && !up; i++) if (!(up = await ask("/api/ping"))) await new Promise(r => setTimeout(r, 100));
    if (!up) return {name, ok: false, error: "serve.py did not start:\n" + out};
    const cal = await ask("/api/calendar?url=" + encodeURIComponent(secret));
    if (!cal || cal.statusCode !== 400) return {name, ok: false, error: "the calendar answered " + (cal && cal.statusCode)};
    await new Promise(r => setTimeout(r, 400));
    const short = "https://cal.exa…r.ics";
    /* The address to go to is a name, grouptodo.localhost, and the server
       answers to it: browsers send any *.localhost to this computer. */
    if (!/GroupToDo started/.test(out) || !out.includes(`Go to`) || !out.includes(`http://grouptodo.localhost:${port}/`) || !out.includes(log))
      return {name, ok: false, error: "the start box lacks the address or the log:\n" + out};
    const named = await new Promise(ok => get(`http://127.0.0.1:${port}/api/ping`,
      {agent: false, headers: {Host: `grouptodo.localhost:${port}`, Origin: `http://grouptodo.localhost:${port}`}},
      res => { res.resume(); res.on("end", () => ok(res)); }).on("error", () => ok(null)));
    if (!named || named.statusCode !== 200) return {name, ok: false, error: "grouptodo.localhost answered " + (named && named.statusCode)};
    if (!/[┌╭]/.test(out)) return {name, ok: false, error: "no box:\n" + out};
    /* serve.py's one folder is not the app's areas: it says so, and how an
       area is put in it. */
    if (!out.includes("Server folder") || !out.includes(vault) || /\bVault\s{2,}/.test(out))
      return {name, ok: false, error: "the folder is not called Server folder:\n" + out};
    if (!out.includes("Your areas › Use server folder"))
      return {name, ok: false, error: "the box does not say how to use the folder:\n" + out};
    if (/GET \/api\/ping/.test(out)) return {name, ok: false, error: "request lines still go to the terminal:\n" + out};
    if (!out.split("\n").some(l => l.startsWith("!") && l.includes(short)))
      return {name, ok: false, error: "the failed calendar is not an ! line with the short link:\n" + out};
    const now = readFileSync(log, "utf-8"), old = existsSync(log + ".1") ? readFileSync(log + ".1", "utf-8") : "";
    if (/secret-token/.test(out + now + old)) return {name, ok: false, error: "the calendar link shows in full"};
    if (!old.startsWith("old line 0")) return {name, ok: false, error: "the log did not rotate at 500 lines"};
    if (old.trimEnd().split("\n").length !== 500) return {name, ok: false, error: "the old log has " + old.trimEnd().split("\n").length + " lines"};
    if (!now.includes("/api/calendar") || !now.includes(short)) return {name, ok: false, error: "the log lacks the calendar request:\n" + now};
    if (readdirSync(dir).length !== 2) return {name, ok: false, error: "more than one old log: " + readdirSync(dir)};
    return {name, ok: true};
  } catch (e) { return {name, ok: false, error: String(e)}; }
  finally {
    server.kill();
    setTimeout(() => { for (const d of [dir, vault]) try { rmSync(d, {recursive: true, force: true}); } catch {} }, 500);
  }
}

/* serve.py keeps several folders, one per area, each at its own address
   (f/<name>/api/...). The app adds them (serve.py opens the folder picker on
   this computer; here fixed answers stand in for it) and removes them; the
   list is remembered for the next start. No folder is built in. An old
   single choice carries over. --vault keeps working and locks the list.
   With no folder and a real terminal, serve.py asks at start-up and says
   why; x stops the asking. */
async function serveFolderTestRun(name) {
  const {spawn} = await import("node:child_process");
  const {mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync: rd} = await import("node:fs");
  const {tmpdir} = await import("node:os");
  const {request} = await import("node:http");
  const dir = mkdtempSync(join(tmpdir(), "gtd-folder-"));
  const home = join(dir, "home"), notes = join(dir, "Notes"), work = join(dir, "Work"), config = join(dir, "cfg", "serve.json");
  mkdirSync(join(home, "storage", "shared", "Documents", "OrgMode"), {recursive: true});
  mkdirSync(notes); mkdirSync(work);
  writeFileSync(join(work, "w.md"), "- TODO in work\n");
  const py = process.platform === "win32" ? "python" : "python3";
  const env = {...process.env, HOME: home, USERPROFILE: home, GTD_CONFIG: config, GTD_PICK_FOLDER: notes + "|" + work,
               PREFIX: "/data/data/com.termux/files/usr"};
  delete env.GTD_VAULT;
  const servers = [];
  const start = async (extra = [], {input = null, more = {}} = {}) => {
    const port = 18000 + Math.floor(Math.random() * 2000);
    const proc = spawn(py, [join(ROOT, "serve.py"), "--port", String(port), "--log-file", join(dir, "x.log"), ...extra],
      {env: {...env, ...more}, stdio: [input === null ? "ignore" : "pipe", "pipe", "pipe"]});
    servers.push(proc);
    let out = "";
    proc.stdout.on("data", d => out += d.toString("utf-8"));
    proc.stderr.on("data", d => out += d.toString("utf-8"));
    if (input !== null) { proc.stdin.write(input); proc.stdin.end(); }
    const ask = (method, path, headers = {}, body = null) => new Promise(ok => {
      if (body) headers = {...headers, "Content-Length": Buffer.byteLength(body)};
      const req = request({host: "127.0.0.1", port, path, method, agent: false, headers}, res => {
        let s = ""; res.on("data", d => s += d); res.on("end", () => { let j = null; try { j = JSON.parse(s); } catch {} ok({status: res.statusCode, json: j, text: s}); });
      });
      req.on("error", () => ok(null)); if (body) req.write(body); req.end();
    });
    for (let i = 0; i < 50; i++) { const r = await ask("GET", "/api/ping"); if (r) return {ask, out: () => out, stop: () => proc.kill()}; await new Promise(r => setTimeout(r, 100)); }
    throw new Error("serve.py did not start:\n" + out);
  };
  const own = {"X-GroupTodo": "folder"};
  const same = (a, b) => String(a || "").toLowerCase() === String(b || "").toLowerCase();
  const fail = error => ({name, ok: false, error});
  try {
    let s = await start();
    let p = (await s.ask("GET", "/api/ping")).json;
    if (p.vault || (p.folders || []).length || !p.folderChoosable) return fail("a folder served unasked: " + JSON.stringify(p));
    if (!p.startedAt) return fail("no startedAt for the app's once-per-start notice");
    if ((await s.ask("POST", "/api/server-folder")).status !== 403) return fail("a request without the app's header added a folder");
    const a = await s.ask("POST", "/api/server-folder", own), b = await s.ask("POST", "/api/server-folder", own);
    if (a?.status !== 200 || !same(a.json.folder.path, notes) || a.json.folder.name !== "Notes") return fail("adding Notes answered " + JSON.stringify(a));
    if (b?.status !== 200 || !same(b.json.folder.path, work)) return fail("adding Work answered " + JSON.stringify(b));
    p = (await s.ask("GET", "/api/ping")).json;
    if (p.folders.map(f => f.name).join() !== "Notes,Work") return fail("folders: " + JSON.stringify(p.folders));
    if (p.folders[1].base !== "f/Work" || p.folders[1].files !== 1) return fail("Work's address or count: " + JSON.stringify(p.folders[1]));
    const list = await s.ask("GET", "/f/Work/api/list");
    if (list?.status !== 200 || list.json.join() !== "w.md") return fail("Work's own list: " + JSON.stringify(list));
    if ((await s.ask("PUT", "/f/Notes/api/file?path=n.md", {}, "- TODO note\n")).status !== 200) return fail("writing into Notes failed");
    if (!rd(join(notes, "n.md"), "utf-8").includes("TODO note")) return fail("Notes' file is not in the Notes folder");
    if ((await s.ask("GET", "/f/Nope/api/list")).status !== 404) return fail("an unknown folder answered");
    if ((await s.ask("GET", "/api/list")).status === 200) return fail("the root serves a folder without --vault");
    s.stop();
    s = await start();
    p = (await s.ask("GET", "/api/ping")).json;
    if (p.folders.map(f => f.name).join() !== "Notes,Work") return fail("not remembered: " + JSON.stringify(p.folders));
    if ((await s.ask("DELETE", "/api/server-folder?name=Notes", own)).status !== 200) return fail("Remove failed");
    p = (await s.ask("GET", "/api/ping")).json;
    if (p.folders.map(f => f.name).join() !== "Work") return fail("after Remove: " + JSON.stringify(p.folders));
    s.stop();
    // A single folder chosen before this carries over as one of the list.
    writeFileSync(config, JSON.stringify({vault: notes}));
    s = await start();
    p = (await s.ask("GET", "/api/ping")).json;
    if (p.folders.map(f => f.name).join() !== "Notes") return fail("the old single choice was lost: " + JSON.stringify(p));
    s.stop();
    s = await start(["--vault", work]);
    p = (await s.ask("GET", "/api/ping")).json;
    if (p.folderChoosable || !same(p.vault, work)) return fail("--vault: " + JSON.stringify(p));
    if ((await s.ask("GET", "/api/list")).status !== 200) return fail("--vault no longer serves at the root");
    if ((await s.ask("POST", "/api/server-folder", own)).status !== 403) return fail("--vault was overridden");
    s.stop();
    // Start-up: no folder and a terminal, so it asks, says why, and y picks one.
    writeFileSync(config, "{}");
    const tty = {GTD_INTERACTIVE: "1", GTD_PICK_FOLDER: notes};
    s = await start([], {input: "y\n\n", more: tty});
    let out = s.out();
    if (!/phone/i.test(out) || !/\[y/.test(out)) return fail("the start-up question does not say why:\n" + out);
    p = (await s.ask("GET", "/api/ping")).json;
    if (p.folders.map(f => f.name).join() !== "Notes") return fail("y at start-up added no folder:\n" + out);
    s.stop();
    writeFileSync(config, "{}");
    s = await start([], {input: "x\n", more: tty});
    s.stop();
    if (JSON.parse(rd(config, "utf-8")).ask !== false) return fail("x did not stop the asking: " + rd(config, "utf-8"));
    s = await start([], {input: "y\n", more: tty});
    out = s.out();
    s.stop();
    if (/\[y/.test(out)) return fail("asked again after x:\n" + out);
    return {name, ok: true};
  } catch (e) { return fail(String(e && e.stack || e)); }
  finally {
    servers.forEach(x => x.kill());
    setTimeout(() => { try { rmSync(dir, {recursive: true, force: true}); } catch {} }, 500);
  }
}

async function stripBuildTest(name) {
  const {stripJs, stripCss, stripHtml} = await import("../strip.mjs");
  const {Script} = await import("node:vm");
  const cases = [
    ["a comment and the indentation go", "  // note\n  const a = 1;   /* x */\n\n    b();  \n", "const a = 1;\nb();\n"],
    ["// and /* inside strings stay", 'const u = "http://x/*y*/"; const v = \'//\';\n', 'const u = "http://x/*y*/"; const v = \'//\';\n'],
    ["a regex holding // and /* stays", "const r = /\\/\\/|\\/\\*|[/*]/g;  // c\n", "const r = /\\/\\/|\\/\\*|[/*]/g;\n"],
    ["a division is not a regex", "const h = (a + b) / 2 / 3; // c\n", "const h = (a + b) / 2 / 3;\n"],
    ["a template keeps its lines and its indentation", "const t = `a\n    // not a comment\n  ${x ? `i\n  j` : \"}\"} /* k */\n`;\n  f();\n", "const t = `a\n    // not a comment\n  ${x ? `i\n  j` : \"}\"} /* k */\n`;\nf();\n"],
    ["a string continued over a line keeps its indentation", 'const s = "a\\\n   b";\n', 'const s = "a\\\n   b";\n'],
    ["the line break that ends a statement stays", "let a = 1\n  /* c */\nlet b = 2\n", "let a = 1\nlet b = 2\n"],
  ];
  for (const [what, from, want] of cases) {
    const got = stripJs(from);
    if (got !== want) return {name, ok: false, error: what + ": " + JSON.stringify(got) + " is not " + JSON.stringify(want)};
  }
  const css = stripCss("/* c */\n.a {\n  color: red; /* d */\n  content: \"/* e */\";\n}\n");
  if (css !== '.a {\ncolor: red;\ncontent: "/* e */";\n}\n') return {name, ok: false, error: "css: " + JSON.stringify(css)};
  if (stripHtml("<!-- c -->\n<div>\n  <!--@css-->\n</div>\n") !== "<div>\n<!--@css-->\n</div>\n") return {name, ok: false, error: "html"};
  /* The file that ships: every script still compiles. */
  const app = readFileSync(join(ROOT, "grouptodo.html"), "utf-8");
  const blocks = [...app.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map(m => m[1]);
  if (blocks.length !== 6) return {name, ok: false, error: blocks.length + " scripts, not 6"};
  try { blocks.forEach((b, i) => new Script(b, {filename: "script" + (i + 1)})); }
  catch (e) { return {name, ok: false, error: String(e)}; }
  return {name, ok: true};
}
