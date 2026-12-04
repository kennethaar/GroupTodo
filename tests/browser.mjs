/* The demo in a headless Edge or Chrome, driven over the DevTools protocol.
   Shared by the regression battery (run.mjs) and the help's screenshots
   (screenshots.mjs), so both see the app the same way.

   openDemo() rebuilds docs/demo.html from grouptodo.html (after copying the
   newest CHANGELOG.md entries into the help), starts a browser with a
   throwaway profile, opens the demo and waits for the app to finish starting.
   Needs Node 22+ (built-in fetch and WebSocket) and Python for the builds. */
import {spawn, spawnSync} from "node:child_process";
import {get} from "node:http";
import {existsSync, mkdtempSync, readdirSync, rmSync, statSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const sleep = ms => new Promise(r => setTimeout(r, ms));
/* JSON over plain http. Node 24's fetch can fail an internal assert, outside
   any catch, when the browser drops a connection while it is starting up. */
const getJSON = url => new Promise((ok, bad) => {
  get(url, res => { let s = ""; res.setEncoding("utf8"); res.on("data", d => s += d);
    res.on("end", () => { try { ok(JSON.parse(s)); } catch (e) { bad(e); } }); res.on("error", bad); }).on("error", bad);
});

/* ---------- the demo, fresh from the app ----------
   What's new in the help is copied from CHANGELOG.md first, so the version
   that is pushed carries its own news. */
function buildDemo() {
  /* grouptodo.html is built from src/ by build.mjs, after the news is written. */
  for (const script of ["build-help-news.py", "BUILD", "build-demo.py"]) {
    if (script === "BUILD") {
      const r = spawnSync(process.execPath, [join(ROOT, "build.mjs")], {encoding: "utf-8"});
      if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
      continue;
    }
    for (const py of ["python", "py", "python3"]) {
      const r = spawnSync(py, [join(ROOT, "docs", script)], {encoding: "utf-8"});
      if (r.error) continue;
      if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
      break;
    }
  }
  return join(ROOT, "docs", "demo.html");
}

/* ---------- a browser ---------- */
// A cloud session has no Edge or Chrome, only the Chromium that Playwright
// installed, newest version last.
function playwrightChromium() {
  const dir = process.env.PLAYWRIGHT_BROWSERS_PATH || "/opt/pw-browsers";
  let names;
  try { names = readdirSync(dir).filter(n => /^chromium-\d+$/.test(n)); } catch { return []; }
  names.sort((a, b) => b.split("-")[1] - a.split("-")[1]);
  return names.flatMap(n => ["chrome-linux64", "chrome-linux"].map(d => join(dir, n, d, "chrome")));
}
const BROWSERS = [
  process.env.GTD_BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/microsoft-edge", "/usr/bin/google-chrome", "/usr/bin/chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ...playwrightChromium(),
].filter(Boolean);

/* ---------- throwaway profiles ----------
   Each run's profile is deleted on close. On Windows, killing Edge used to
   end only its first process: the rest lived on, headless, holding and
   writing to the profile. 1130 of them and 850 profiles (13-265 MB each)
   once filled the disk. So close() ends the whole tree, and every start
   sweeps what is over an hour old: test browsers still running, then their
   profiles, by when they were made. A run going on now, here or in another
   window, is never that old. */
const PROFILE_PREFIX = "gtd-tests-", PROFILE_MAX_AGE_MS = 60 * 60 * 1000;
function killTree(pid) {
  if (process.platform === "win32") spawnSync("taskkill", ["/PID", String(pid), "/T", "/F"], {stdio: "ignore"});
  else try { process.kill(pid, "SIGKILL"); } catch { /* already gone */ }
}
function sweepProfiles() {
  if (process.platform === "win32") {
    // Only a headless browser on one of our profiles, started over an hour ago.
    const ps = `$cut=(Get-Date).AddMilliseconds(-${PROFILE_MAX_AGE_MS});` +
      `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match '--headless' -and ` +
      `$_.CommandLine -match '--user-data-dir=\\S*${PROFILE_PREFIX}' -and $_.CreationDate -lt $cut } | ` +
      `ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
    spawnSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", ps], {stdio: "ignore", timeout: 60000});
  }
  let names;
  try { names = readdirSync(tmpdir()).filter(n => n.startsWith(PROFILE_PREFIX)); } catch { return; }
  for (const n of names) {
    const p = join(tmpdir(), n);
    try {
      const s = statSync(p);
      if (Date.now() - (s.birthtimeMs || s.ctimeMs) > PROFILE_MAX_AGE_MS) rmSync(p, {recursive: true, force: true});
    } catch { /* still held: the next start tries again */ }
  }
}

/* The demo open and started. Returns {evaluate, cdp, pageErrors, close}. */
export async function openDemo({width = 1400, height = 900} = {}) {
  sweepProfiles();
  const demo = buildDemo();
  const exe = BROWSERS.find(p => existsSync(p));
  if (!exe) { console.error("No Edge or Chrome found. Set GTD_BROWSER to its path."); process.exit(1); }

  const profile = mkdtempSync(join(tmpdir(), PROFILE_PREFIX));
  const port = 9300 + Math.floor(Math.random() * 500);
  const browser = spawn(exe, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=" + port, "--user-data-dir=" + profile,
    "--window-size=" + width + "," + height,
    // A headless browser with no mouse plugged in can read as a touch screen
    // (hover:none), which always shows the upkeep that waits for the pointer.
    // Test as a desktop with a mouse, wherever it runs.
    "--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4",
    // Chromium will not start as root with its sandbox on, and a cloud session runs as root.
    ...(process.platform === "linux" && process.getuid && process.getuid() === 0 ? ["--no-sandbox"] : []),
    "about:blank",
  ], {stdio: "ignore"});
  let ws = null;
  const close = async () => {
    try { ws && ws.close(); } catch { /* already gone */ }
    killTree(browser.pid);
    // Edge lets go of its profile a moment after it is killed: try a few times.
    for (let i = 0; i < 5; i++) {
      await sleep(300 * (i + 1));
      try { rmSync(profile, {recursive: true, force: true}); break; } catch { /* still held; sweepProfiles gets it later */ }
    }
  };
  try {
    let target;
    for (let i = 0; i < 100 && !target; i++) {
      try {
        const list = await getJSON(`http://127.0.0.1:${port}/json/list`);
        target = list.find(t => t.type === "page");
      } catch { /* not listening yet */ }
      if (!target) await sleep(100);
    }
    if (!target) throw new Error("the browser did not start");

    /* ---------- a small CDP client ---------- */
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((ok, bad) => { ws.onopen = ok; ws.onerror = bad; });
    let seq = 0;
    const waiting = new Map();
    const pageErrors = [];
    const listeners = new Map();   // CDP event name -> handlers, from on()
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && waiting.has(m.id)) {
        const {ok, bad} = waiting.get(m.id);
        waiting.delete(m.id);
        m.error ? bad(new Error(m.error.message)) : ok(m.result);
      } else if (m.method && listeners.has(m.method)) {
        for (const fn of listeners.get(m.method)) fn(m.params);
      }
      if (m.method === "Runtime.exceptionThrown") {
        const d = m.params.exceptionDetails;
        pageErrors.push((d.exception && d.exception.description) || d.text);
      }
    };
    const cdp = (method, params = {}) => new Promise((ok, bad) => {
      const id = ++seq;
      waiting.set(id, {ok, bad});
      ws.send(JSON.stringify({id, method, params}));
    });
    const evaluate = async (expression, timeout = 120000) => {
      const r = await cdp("Runtime.evaluate", {expression, awaitPromise: true, returnByValue: true, timeout});
      if (r.exceptionDetails) {
        const d = r.exceptionDetails;
        throw new Error((d.exception && d.exception.description) || d.text);
      }
      return r.result.value;
    };

    await cdp("Runtime.enable");
    await cdp("Page.enable");
    // A headless window never has the focus, so a line's focus and blur would not fire.
    await cdp("Emulation.setFocusEmulationEnabled", {enabled: true});
    await cdp("Page.navigate", {url: pathToFileURL(demo).href});

    let ready = false;
    for (let i = 0; i < 300 && !ready; i++) {
      await sleep(100);
      try { ready = await evaluate("typeof INIT_DONE !== 'undefined' && INIT_DONE && V.loaded"); } catch { /* still loading */ }
    }
    if (!ready) throw new Error("the app did not finish starting\n" + pageErrors.join("\n"));
    // Hear a CDP event, such as Runtime.bindingCalled.
    const on = (method, fn) => { if (!listeners.has(method)) listeners.set(method, []); listeners.get(method).push(fn); };
    return {evaluate, cdp, on, pageErrors, close};
  } catch (e) {
    await close();
    throw e;
  }
}
