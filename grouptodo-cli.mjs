#!/usr/bin/env node
/* GroupToDo from a command line, with no browser, app or server running.

       node grouptodo-cli.mjs help

   For a script, a server, or an AI assistant (skills/grouptodo-cli/SKILL.md).
   It sits beside grouptodo.html and runs the app's own code from it: a rename
   here is the app's rename, links and all, and cannot drift from it. Only the
   screen is missing. The files are read from and written to the folder
   directly, so it works whether or not the app or serve.py is open on them.

   Which folder: --vault DIR, or GTD_VAULT, or a config file, by default
   ~/.config/grouptodo/cli.json (GTD_CLI_CONFIG names another):

       {
         "me": "Full Name",                        whose journal; needed only when there are several
         "areas": {"Home": "~/vaults/home"},       the first is the one used without --area
         "private": {
           "pages": ["pages/z/Mail digest *"],     never shown: file names, * for anything
           "ids": ["vn-"]                          nor lines whose id:: starts so, and what is under them
         }
       }

   Private is for what must not reach an AI in the cloud. It is left out of
   everything printed and only counted. A rename still mends links in it. It
   does not stop a program that opens the files itself.

   Writing: the page on disk is compared with the one that was read, and the
   command starts over if somebody saved in between. The old file goes to
   .history/ first, as serve.py does it, so delete and the rest can be undone
   with restore. Needs Node 22 or newer and nothing else. */
import {createHash} from "node:crypto";
import {appendFileSync, copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync} from "node:fs";
import {homedir, tmpdir} from "node:os";
import {dirname, join, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";
import vm from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url));
const HELP = `grouptodo <command> [options]

Read
  areas                         the folders this can work in
  tasks [words]                 open next actions, each with an id (t1a2b3c)
      --project REF  --context NAME  --state TODO|DOING|WAIT  --due overdue|today|week
  projects [1|2|3|0|-]          active (1), someday (2), waiting (3), completed (0), cancelled (-)
  page REF                      one page as markdown: "1/Fix sink", "p/Name", "2026-10-05", "today"
  search WORDS                  lines and page names with all the words
  links REF                     pages that link to this one
  check                         broken links, pages nobody links to, projects with no next action
  history REF                   earlier versions of a page

Write
  add "TEXT"                    a task on today's page, read as the app reads it:
                                "Call Ola @phone tomorrow"
      --to REF  --due DATE  --note (a plain line, not a task)
  done ID                       tick a task off; a repeating one gets its next
  state ID TODO|DOING|WAIT|DONE|CANCELLED
  due ID DATE|none              DATE is 2026-10-05, or words: tomorrow, friday
  new REF [--outcome TEXT]      a page; its folder is its kind: "1/Fix sink", "p/Name", "z/Note"
  set REF KEY VALUE             a page property; an empty VALUE takes it away
  rename REF "NEW NAME"         and every link to it
  move REF 1|2|3|0|-            a project's status
  delete REF                    kept in .history, see restore
  restore REF [NUMBER]          an earlier version, the newest unless a number from history

Options
  --area NAME   --vault DIR   --json   --limit N
  --dry-run     say which files would change, write nothing
`;

class Stop extends Error {}                     // something to tell the user, not a fault in here
const stop = text => { throw new Stop(text); };

/* ---------- the app, without its screen ---------- */

/* Stands in for anything of the browser's: whatever is asked of it, it answers
   with itself. The code that draws runs into it and does nothing. */
function nothing() {
  const it = new Proxy(function () {}, {
    get: (_, k) => k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function* () {} :
      k === "length" ? 0 : k === "then" ? undefined : k === "toString" ? () => "" : it,
    set: () => true, has: () => true, apply: () => it, construct: () => it,
  });
  return it;
}

function loadApp(said) {
  const page = join(HERE, "grouptodo.html");
  if (!existsSync(page)) stop("grouptodo.html is not beside this file: " + HERE);
  const html = readFileSync(page, "utf-8");
  const stub = nothing(), kept = new Map();
  class Nothing { observe() {} unobserve() {} disconnect() {} }
  const storage = {getItem: k => kept.get(k) ?? null, setItem: (k, v) => void kept.set(k, String(v)),
    removeItem: k => void kept.delete(k), key: i => [...kept.keys()][i] ?? null, get length() { return kept.size; }};
  const quiet = () => {};
  const ctx = {
    console: {log: quiet, info: quiet, warn: quiet, error: quiet, debug: quiet, table: quiet},
    URL, URLSearchParams, TextEncoder, TextDecoder, Blob, structuredClone, crypto, performance,
    setTimeout: () => 0, clearTimeout: quiet, setInterval: () => 0, clearInterval: quiet, queueMicrotask: quiet,
    requestAnimationFrame: () => 0, cancelAnimationFrame: quiet, addEventListener: quiet, removeEventListener: quiet,
    document: stub, history: stub, matchMedia: () => stub, getComputedStyle: () => stub,
    navigator: {language: "en", languages: ["en"], userAgent: "grouptodo-cli"},
    location: {href: "http://localhost/", origin: "http://localhost", protocol: "http:", hostname: "localhost", pathname: "/", search: "", hash: ""},
    localStorage: storage, sessionStorage: storage, fetch: async () => { throw new Error("no network"); },
    innerWidth: 1200, innerHeight: 900, CSS: {escape: String},
  };
  for (const k of ["MutationObserver", "ResizeObserver", "IntersectionObserver", "HTMLElement", "Element", "Node", "Image", "Audio",
    "Event", "CustomEvent", "KeyboardEvent"]) ctx[k] = class extends Nothing {};
  ctx.window = ctx.self = ctx;
  vm.createContext(ctx);

  // Everything but the start: that one opens areas, seeds a new one and draws.
  const START = "(async function init() {";
  const scripts = [...html.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map(m => m[1]);
  if (!scripts.some(s => s.includes(START))) stop("This grouptodo.html is not one the command line knows. Use the two files from the same version.");
  scripts.forEach((s, i) => vm.runInContext(s.replace(START, () => START + " return;"), ctx, {filename: "grouptodo.html script " + (i + 1)}));

  /* What would ask or tell on screen. A question has no one to answer it here,
     so each is left as the app leaves it when the question is closed. */
  ctx.cliSaid = text => said.push(String(text));
  vm.runInContext(`
    render = renderNav = scheduleFlush = scheduleAutoSync = scheduleTemplateRefresh = presentSoon = modal = closeModal = () => {};
    nudgeToast = offerDone = offerNextOccurrence = askProjectIfNew = askWaitingFor = offerCopyRefsOnDone = () => {};
    checkProjectCompletion = projectCompletionPrompt = () => {};
    askRenameOntoTwin = (path, twin) => cliSaid("There is already a project of that name: " + pageRef(twin));
    notify = text => cliSaid(text);
  `, ctx);
  return vm.runInContext(`({V, LOADED, Spaces, PREF, STATUS_DIRS, STATUS_TEXT, OPEN_STATES, TODO_STATES, LINK_PREFIXES,
    version: APP_VERSION, newRecord, fillRecord, bindActive, parsePage, serializePage, serializeBlockLines, walkBlocks, flattenBlocks,
    newBlock, pageRef, pageTitle, pageKind, baseName, slugify, findExistingPage, resolveWikiPath, isJournalPath, statusDirOf, linksIn,
    leafActions, projectsIn, stuckActiveProjects, healthScan, backlinksTo, isStencilPath, inContext, plainTitle, projectOfBlock,
    renamePage, setProjectStatus, setBlockState, setDue, createProjectPage, pageTemplateFor, putPage, removePage, touch,
    ensureJournal, parseWhen, applyWhen, readMarks, linkKnownNames, contextOf, contextList, mergeLookalikeContext, createLinkedPages,
    stampAuthor, assignBlock, ensureDefaultTemplates, todayISO, dueDate, clearMemo})`, ctx);
}

/* ---------- the folder ---------- */

const SKIP = new Set(["node_modules", "logseq"]);       // and every name with a dot first, as serve.py
function listFiles(root, rel = "", out = []) {
  for (const d of readdirSync(join(root, rel), {withFileTypes: true})) {
    if (d.name.startsWith(".")) continue;
    const at = rel ? rel + "/" + d.name : d.name;
    if (d.isDirectory()) { if (!SKIP.has(d.name)) listFiles(root, at, out); }
    else if (d.isFile() && d.name.endsWith(".md")) out.push(at);
  }
  return out;
}
const readOr = (full, other = null) => {
  try { return readFileSync(full, "utf-8"); }
  catch (e) { if (e.code === "ENOENT") return other; throw e; }
};

/* A path from a page's name, kept inside the folder: no .., no dot folders
   (.git, .history), no link that leads out. */
function inside(root, rel) {
  const full = resolve(root, rel);
  if (!full.startsWith(root + sep) || !rel.endsWith(".md") || rel.split("/").some(p => p.startsWith("."))) stop("Not a page in this folder: " + rel);
  for (let at = dirname(full); at.startsWith(root + sep); at = dirname(at))
    if (existsSync(at) && lstatSync(at).isSymbolicLink()) stop("Not a page in this folder: " + rel);
  return full;
}

/* Earlier versions, the way serve.py's keep_version keeps them (#407): at most
   one per ten minutes for a save, always one before a delete, the last 20 and
   none older than 30 days. A command here always keeps one: nobody is typing,
   and each is something to be able to take back. */
const HISTORY_KEEP = 20, HISTORY_DAYS = 30;
const versionsOf = (root, rel) => {
  const dir = join(root, ".history", rel);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(n => n.endsWith(".md")).map(n => ({file: join(dir, n), at: statSync(join(dir, n)).mtimeMs}))
    .sort((a, b) => b.at - a.at);
};
function keepVersion(root, rel) {
  const now = new Date(), two = n => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())} ${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}`;
  const dir = join(root, ".history", rel);
  mkdirSync(dir, {recursive: true});
  let to = "";
  for (let us = now.getMilliseconds() * 1000; !to || existsSync(to); us++) to = join(dir, `${stamp}.${String(us).padStart(6, "0")}.md`);
  copyFileSync(join(root, rel), to);
  versionsOf(root, rel).forEach((v, i) => { if (i >= HISTORY_KEEP || v.at < now - HISTORY_DAYS * 86400e3) rmSync(v.file); });
}

/* One command at a time on a folder, whoever runs it. A lock left behind by one
   that was killed is taken after half a minute. */
function withLock(root, fn) {
  const lock = join(tmpdir(), "grouptodo-cli-" + createHash("sha256").update(root).digest("hex").slice(0, 16) + ".lock");
  for (const until = Date.now() + 40e3; ;) {
    try { mkdirSync(lock); break; }
    catch (e) {
      if (e.code !== "EEXIST") throw e;
      try { if (Date.now() - statSync(lock).mtimeMs > 30e3) { rmSync(lock, {recursive: true, force: true}); continue; } } catch (_) { continue; }
      if (Date.now() > until) stop("Another command is still working on this folder. Try again in a moment.");
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
  }
  try { return fn(); } finally { rmSync(lock, {recursive: true, force: true}); }
}

/* ---------- one area, read in ---------- */

const CONFIG = process.env.GTD_CLI_CONFIG || join(process.env.XDG_CONFIG_HOME || join(homedir(), ".config"), "grouptodo", "cli.json");
function readConfig() {
  const text = readOr(CONFIG);
  if (text === null) return {};
  // Not read past: it may be the file that says what is private.
  try { return JSON.parse(text); } catch (e) { stop(CONFIG + " is not valid JSON: " + e.message); }
}
const home = p => p.replace(/^~(?=$|[\\/])/, homedir());

function folderOf(config, opts) {
  const areas = config.areas || {}, names = Object.keys(areas);
  const dir = opts.vault || (!opts.area && process.env.GTD_VAULT);
  let name = opts.area || names[0];
  if (!dir) {
    if (!name) stop("No folder to work in. Give --vault DIR, or list your areas in " + CONFIG + ".");
    name = names.find(n => n.toLowerCase() === name.toLowerCase()) || stop("No area called " + name + ". There is: " + (names.join(", ") || "none") + ".");
  } else name = "Vault";
  const root = resolve(home(dir || areas[name]));
  if (!existsSync(join(root, "pages")) && !existsSync(join(root, "journals"))) stop("Not a GroupToDo folder (no pages/ or journals/): " + root);
  return {name, root};
}

function openArea(config, {name, root}) {
  const said = [], app = loadApp(said), files = new Map();
  for (const rel of listFiles(root)) files.set(rel, readFileSync(join(root, rel), "utf-8"));
  app.Spaces.list = [{name, kind: "memory", label: name}];
  app.Spaces.active = name;
  const people = existsSync(join(root, "journals")) ? readdirSync(join(root, "journals"), {withFileTypes: true}).filter(d => d.isDirectory() && !d.name.startsWith(".")) : [];
  const me = config.me || (people.length === 1 ? people[0].name : "");
  if (me) app.PREF.set("identity", me);
  const rec = app.newRecord(name, {kind: "memory", label: name});
  app.fillRecord(rec, files);
  app.LOADED.set(name, rec);
  app.bindActive(name);
  const hidden = privacy(app, config.private || {});
  /* The app makes the templates a new folder lacks (what a finished task is
     stamped with, say). Here they are only in memory: the app's to write. */
  app.ensureDefaultTemplates();
  for (const path of app.V.dirty) hidden.add(path);
  app.V.dirty.clear();
  app.clearMemo();
  return {app, root, name, me, files, said, raw: new Map(), hidden};
}

/* What is never printed. A page made of nothing but private lines is private
   itself, since its name was taken from them; a day page is not. */
function privacy(app, {pages = [], ids = []}) {
  const globs = pages.map(g => new RegExp("^" + g.replace(/\.md$/i, "").split("*").map(s => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$", "i"));
  const own = b => Object.entries(b.props || {}).some(([k, v]) => k.toLowerCase() === "id" && ids.some(i => String(v).startsWith(i)));
  const lines = new WeakSet(), shut = new Set();
  const mark = (blocks, under) => { for (const b of blocks || []) { const p = under || own(b); if (p) lines.add(b); mark(b.children, p); } };
  const byName = path => globs.some(g => g.test(path.replace(/\.md$/i, "")));
  for (const [path, page] of app.V.pages) {
    mark(page.blocks, false);
    if (byName(path) || page.blocks.length && !app.isJournalPath(path) && page.blocks.every(b => lines.has(b))) shut.add(path);
  }
  return {page: path => shut.has(path) || byName(path), line: b => lines.has(b), add: path => shut.add(path)};
}

/* ---------- finding things ---------- */

const bare = ref => String(ref || "").trim().replace(/^\[\[([\s\S]*)\]\]$/, "$1").split("][")[0].split("|")[0].replace(/^pages\//, "").replace(/\.md$/i, "");
const low = s => String(s || "").normalize("NFC").toLowerCase();

function findPage(a, ref) {
  const {app, hidden} = a, want = bare(ref);
  if (!want) stop("Which page? Give its name, such as \"1/Fix sink\".");
  const seen = p => !hidden.page(p);
  const at = app.findExistingPage(low(want) === "today" ? app.todayISO() : want);
  if (at && seen(at)) return at;
  const all = [...app.V.pages.keys()].filter(seen), name = low(want);
  const same = all.filter(p => low(app.pageTitle(p)) === name || low(app.baseName(p)) === name);
  if (same.length === 1) return same[0];
  const near = same.length ? same : all.filter(p => low(app.pageRef(p)).includes(name.split("/").pop())).slice(0, 8);
  stop((same.length ? "Several pages are called " : "No page called ") + want + "." + (near.length ? " Did you mean: " + near.map(app.pageRef).join(", ") : ""));
}

/* A line's id here is made from its page and its words, so nothing has to be
   written to the file for a list to be answered. Ticked off or dated it keeps
   the id; reworded or moved it gets another. */
function lineIds(a) {
  if (a.ids) return a.ids;
  const by = new Map(), of = new Map(), times = new Map();
  for (const [path, page] of a.app.V.pages) {
    if (a.hidden.page(path)) continue;
    a.app.walkBlocks(page.blocks, b => {
      if (a.hidden.line(b)) return;
      const key = path + "\0" + b.title, n = times.get(key) || 0;
      times.set(key, n + 1);
      let id = "";
      for (let salt = 0; !id || by.has(id); salt++) id = "t" + createHash("sha1").update(key + "\0" + n + "\0" + salt).digest("hex").slice(0, 7);
      by.set(id, {path, block: b});
      of.set(b, id);
    });
  }
  return a.ids = {by, of};
}
const findLine = (a, id) => lineIds(a).by.get(low(id)) || stop("No line with the id " + id + ". The words may have changed: list the tasks again.");

const dateFrom = (a, text) => {
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    if (Number.isNaN(Date.parse(text)) || new Date(text).toISOString().slice(0, 10) !== text) stop("Not a day: " + text);
    return text;
  }
  const w = a.app.parseWhen("x " + text);
  return w && w.title === "x" && (w.DEADLINE || w.SCHEDULED) || stop("Not a date: " + text + ". Use 2026-10-05, or a word such as tomorrow or friday.");
};

/* ---------- the commands ----------
   Each returns {text, ...}: text is what is printed, the rest is --json. */

const cut = (list, o, line) => {
  const n = o.limit || 100;
  return list.slice(0, n).map(line).join("\n") + (list.length > n ? `\n... ${list.length - n} more (--limit ${list.length})` : "");
};
const taskRow = (a, t) => ({id: lineIds(a).of.get(t.block), state: t.block.state, title: t.block.title, page: a.app.pageRef(t.path),
  project: t.projectPath && !a.hidden.page(t.projectPath) ? a.app.pageRef(t.projectPath) : null, due: t.due || null, with: t.assignee || null});
const taskLine = t => [t.id, t.state.padEnd(5), t.title, t.due && "due " + t.due, t.with && "with " + t.with, "| " + t.page].filter(Boolean).join("  ");

const READ = {
  tasks(a, words, o) {
    const {app, hidden} = a, today = app.todayISO();
    const week = new Date(Date.parse(today) + 7 * 86400e3).toISOString().slice(0, 10);
    const inProject = o.project && findPage(a, o.project), state = o.state && o.state.toUpperCase(), want = low(words.join(" ")).split(/\s+/).filter(Boolean);
    const when = {overdue: d => d < today, today: d => d <= today, week: d => d <= week};
    if (o.due && !when[o.due]) stop("--due is overdue, today or week.");
    const tasks = app.leafActions().filter(t => !hidden.page(t.path) && !hidden.line(t.block))
      .filter(t => (!inProject || t.path === inProject || t.projectPath === inProject) && (!state || t.state === state) &&
        (!o.context || app.inContext(t, bare(o.context).replace(/^c\//, "").replace(/^@/, ""))) &&
        (!o.due || t.due && when[o.due](t.due)) && want.every(w => low(t.title).includes(w)))
      .sort((x, y) => (x.due || "9") < (y.due || "9") ? -1 : (x.due || "9") > (y.due || "9") ? 1 : 0).map(t => taskRow(a, t));
    return {tasks, text: tasks.length ? cut(tasks, o, taskLine) : "No open tasks match."};
  },
  projects(a, [code = "1"], o) {
    const {app, hidden} = a;
    if (!app.STATUS_DIRS[code]) stop("A project's folder is 1, 2, 3, 0 or -.");
    const projects = app.projectsIn(code).filter(p => !hidden.page(p)).map(p => ({ref: app.pageRef(p), outcome: app.V.pages.get(p).props.outcome || ""}));
    return {projects, text: projects.length ? cut(projects, o, p => p.ref + (p.outcome ? "  =>  " + p.outcome : "")) : "None."};
  },
  page(a, [ref]) {
    const {app, hidden} = a, path = findPage(a, ref), page = app.V.pages.get(path);
    let left = 0;
    const open = blocks => blocks.filter(b => !hidden.line(b) || (left++, false)).map(b => ({...b, children: open(b.children || [])}));
    const markdown = app.serializePage({props: page.props, blocks: open(page.blocks)});
    return {ref: app.pageRef(path), path, markdown, notShown: left,
      text: markdown.trimEnd() + (left ? `\n\n(${left} private line${left > 1 ? "s" : ""} not shown)` : "")};
  },
  search(a, words, o) {
    const {app, hidden} = a, want = low(words.join(" ")).split(/\s+/).filter(Boolean);
    if (!want.length) stop("Search for what?");
    const all = t => want.every(w => low(t).includes(w)), hits = [];
    for (const [path, page] of app.V.pages) {
      if (hidden.page(path)) continue;
      const ref = app.pageRef(path);
      if (all(ref + " " + app.pageTitle(path) + " " + Object.values(page.props).join(" "))) hits.push({page: ref});
      app.walkBlocks(page.blocks, b => {
        if (hidden.line(b) || !all([b.title, ...(b.body || [])].join(" "))) return;
        hits.push({page: ref, id: lineIds(a).of.get(b), state: b.state || null, line: [b.title, ...(b.body || [])].join(" ").slice(0, 300)});
      });
    }
    return {hits, text: hits.length ? cut(hits, o, h => h.line == null ? h.page : `${h.id}  ${h.state ? h.state + " " : ""}${h.line}  | ${h.page}`) : "Nothing found."};
  },
  links(a, [ref], o) {
    const {app, hidden} = a, path = findPage(a, ref);
    const links = app.backlinksTo(path).filter(h => !hidden.page(h.path) && !hidden.line(h.block)).map(h => ({page: app.pageRef(h.path), line: h.block.title}));
    return {ref: app.pageRef(path), links, text: links.length ? cut(links, o, l => `${l.page}  |  ${l.line}`) : "Nothing links to " + app.pageRef(path) + "."};
  },
  check(a, _, o) {
    const {app, hidden} = a, see = x => !hidden.page(x.path) && !(x.block && hidden.line(x.block));
    const broken = app.healthScan().filter(i => i.type === "broken-link" && see(i)).map(i => ({page: app.pageRef(i.path), link: i.text.replace("Broken link: ", "")}));
    const kinds = new Set(["page", "zettel", "review", "recipe", "person", "org"]);
    const orphans = [...app.V.pages.keys()].filter(p => kinds.has(app.pageKind(p)) && !hidden.page(p) && !app.backlinksTo(p).length).map(app.pageRef).sort();
    const stuck = app.stuckActiveProjects().filter(see).map(s => ({project: app.pageRef(s.path), why: s.reason}));
    const part = (head, list, line) => `${head}: ${list.length}` + (list.length ? "\n" + cut(list, {limit: o.limit || 25}, x => "  " + line(x)) : "");
    return {broken, orphans, stuck, text: [part("Broken links", broken, b => `${b.link}  on ${b.page}`),
      part("Active projects with no next action", stuck, s => `${s.project}  (${s.why})`), part("Pages nobody links to", orphans, x => x)].join("\n\n")};
  },
  history(a, [ref]) {
    const path = pagePath(a, ref);
    const versions = versionsOf(a.root, path).map((v, i) => ({number: i + 1, saved: new Date(v.at).toLocaleString("sv-SE"), bytes: statSync(v.file).size}));
    return {versions, text: versions.length ? versions.map(v => `${String(v.number).padStart(3)}  ${v.saved}  ${v.bytes} bytes`).join("\n") : "No earlier versions of " + bare(ref) + "."};
  },
};

// A page that is there, or one that was: history and restore are for both.
function pagePath(a, ref) {
  const want = bare(ref);
  if (!want) stop("Which page?");
  const path = a.app.findExistingPage(want) || a.app.resolveWikiPath(want);
  inside(a.root, path);
  if (a.hidden.page(path)) stop("No page called " + want + ".");
  return path;
}
const free = (a, path) => { const is = low(path); for (const p of a.app.V.pages.keys()) if (low(p) === is) stop("There is already a page there, and this never merges two: " + (a.hidden.page(p) ? "a private one" : a.app.pageRef(p)) + "."); };

function setState(a, id, state) {
  const {app} = a, {path, block} = findLine(a, id);
  if (!app.TODO_STATES.includes(state)) stop("A task is one of " + app.TODO_STATES.join(", ") + ".");
  if (!block.state) stop("That line is a note, not a task.");
  const count = () => app.flattenBlocks([...app.V.pages.values()].flatMap(p => p.blocks)).filter(b => b.title === block.title).length;
  const project = app.projectOfBlock(path, block), lines = count();
  app.setBlockState(path, block, state, {nextNow: true});
  app.clearMemo();
  const stuck = project && !a.hidden.page(project) && app.stuckActiveProjects().some(s => s.path === project);
  return {text: `${state}: ${block.title}` + (count() > lines ? "\nIt repeats: the next one is added." : "") +
    (stuck ? `\n${app.pageRef(project)} has no next action now.` : "")};
}

const WRITE = {
  add(a, words, o) {
    const {app} = a, text = words.join(" ").replace(/\s*[\r\n]+\s*/g, " ").trim();
    if (!text) stop("Add what?");
    if (!a.me && !o.to) stop("Whose day page? Set \"me\" in " + CONFIG + ".");
    const path = o.to ? findPage(a, o.to) : app.ensureJournal(app.todayISO()), page = app.V.pages.get(path);
    let block;
    if (o.note) page.blocks.push(block = app.newBlock({title: text}));
    else {
      // As captureLine does it for the app's own capture box, on any page.
      const when = app.parseWhen(text), marks = app.readMarks(when ? when.title : text);
      const title = app.linkKnownNames(marks.text.replace(/\s{2,}/g, " ").trim()), context = app.contextOf(title);
      if (context && !app.contextList().includes(context)) app.mergeLookalikeContext(context);
      page.blocks.push(block = app.stampAuthor(app.newBlock({state: "TODO", title, props: {}})));
      if (when) app.applyWhen(block, {...when, title});
      if (o.due) app.setDue(block, dateFrom(a, o.due));
      if (marks.who) app.assignBlock(path, block, marks.who, true);
    }
    app.createLinkedPages(block.title);
    app.touch(path);
    const due = app.dueDate(block);
    return {text: `Added to ${app.pageRef(path)}: ${block.state ? block.state + " " : ""}${block.title}${due ? "  due " + due : ""}`};
  },
  done: (a, [id]) => setState(a, id, "DONE"),
  state: (a, [id, state = ""]) => setState(a, id, state.toUpperCase()),
  due(a, [id, ...day]) {
    const {path, block} = findLine(a, id), words = day.join(" ");
    if (!words) stop("Which day? Or none.");
    const iso = low(words) === "none" ? null : dateFrom(a, words);
    a.app.setDue(block, iso);
    a.app.touch(path);
    return {text: `${iso ? "Due " + iso : "No date"}: ${block.title}`};
  },
  new(a, words, o) {
    const {app} = a, want = bare(words.join(" ")), [, kind, name] = /^([^/]+)\/(.+)$/.exec(want) || [, "", want];
    if (!name) stop("What is it called?");
    if (kind && !app.LINK_PREFIXES.has(kind)) stop("No kind of page is called " + kind + "/. Use 1/ for a project, p/ a person, o/ an organisation, z/ a note, a/ an area, c/ a context.");
    if (name.split("/").some(p => p.startsWith("."))) stop("A name cannot start with a dot.");
    const path = app.resolveWikiPath((kind ? kind + "/" : "") + name.split("/").map(app.slugify).join("/"));
    free(a, path);
    // A project of that name on another shelf is the same project.
    if (app.STATUS_DIRS[kind]) Object.values(app.STATUS_DIRS).forEach(dir => free(a, dir + "/" + app.slugify(name) + ".md"));
    if (kind === "1") app.createProjectPage(name);
    else app.putPage(path, app.pageTemplateFor(kind || "page", name));
    const page = app.V.pages.get(path) || stop("The page was not made: " + path);
    page.props.title = name;
    if (o.outcome) page.props.outcome = o.outcome;
    app.touch(path);
    return {ref: app.pageRef(path), text: "Made " + app.pageRef(path) + "."};
  },
  set(a, [ref, key = "", ...value]) {
    const path = findPage(a, ref), k = key.toLowerCase(), v = value.join(" ").replace(/\s*[\r\n]+\s*/g, " ").trim();
    if (!/^[a-z][\w-]*$/.test(k)) stop("A property's name is letters, digits, _ and -.");
    if (k === "title" || k === "status") stop("Use " + (k === "title" ? "rename" : "move") + ", so that the links follow.");
    const {props} = a.app.V.pages.get(path);
    if (v) props[k] = v; else delete props[k];
    a.app.touch(path);
    return {text: `${a.app.pageRef(path)}: ${v ? k + ":: " + v : k + " taken away"}`};
  },
  rename(a, [ref, ...words]) {
    const {app} = a, path = findPage(a, ref), name = words.join(" ").trim(), was = app.pageRef(path);
    if (!name) stop("What is the new name?");
    if (name.includes("/")) stop("A name has no / in it. To change a project's status, use move.");
    if (app.isJournalPath(path)) stop("A day page keeps its date.");
    const to = dirname(path) + "/" + app.slugify(name) + ".md";
    if (low(to) !== low(path)) free(a, to);
    const now = app.renamePage(path, name) || stop(a.said.pop() || "It could not be renamed.");
    return {ref: app.pageRef(now), text: `${was} is now ${app.pageRef(now)}.`};
  },
  move(a, [ref, code]) {
    const {app} = a, path = findPage(a, ref), was = app.pageRef(path);
    if (!app.statusDirOf(path)) stop(was + " is not a project.");
    if (!app.STATUS_DIRS[code]) stop("Move it to 1 (active), 2 (someday), 3 (waiting), 0 (completed) or - (cancelled).");
    const to = app.STATUS_DIRS[code] + "/" + app.baseName(path) + ".md";
    if (to === path) stop(was + " is there already.");
    free(a, to);
    app.setProjectStatus(path, code, {ask: false});
    return {ref: app.pageRef(to), text: `${was} is now ${app.pageRef(to)} (${app.STATUS_TEXT[code]}).`};
  },
  delete(a, [ref]) {
    const {app} = a, path = findPage(a, ref), was = app.pageRef(path), links = app.backlinksTo(path).length;
    app.removePage(path);
    return {text: `Deleted ${was}. "restore" brings it back within ${HISTORY_DAYS} days.` + (links ? `\n${links} link${links > 1 ? "s" : ""} to it now lead nowhere.` : "")};
  },
  restore(a, [ref, number = "1"]) {
    const path = pagePath(a, ref), v = versionsOf(a.root, path)[number - 1];
    if (!v) stop("No such version of " + bare(ref) + ". See: history \"" + bare(ref) + "\"");
    a.raw.set(path, readFileSync(v.file, "utf-8"));
    return {text: `${bare(ref)} is back as it was ${new Date(v.at).toLocaleString("sv-SE")}.`};
  },
};

/* ---------- saving ---------- */

/* What the command changed, compared with what is on disk now. null when
   somebody else saved one of the pages meanwhile. */
function changesOf(a) {
  const {app, root, files} = a, out = [];
  for (const path of app.V.dirty) {
    const page = app.V.pages.get(path);
    if (page) out.push({path, text: app.serializePage(page)});
  }
  for (const path of app.V.removed) if (files.has(path)) out.push({path, text: null});
  for (const [path, text] of a.raw) out.push({path, text});
  const gone = new Set(out.filter(c => c.text === null).map(c => low(c.path)));
  for (const c of out) {
    const full = inside(root, c.path), disk = readOr(full);
    c.was = files.get(c.path) ?? null;
    // A file written on Windows keeps its line endings, or every line of it would count as changed.
    if (c.text !== null && !a.raw.has(c.path) && (c.was || "").includes("\r\n")) c.text = c.text.replace(/\n/g, "\r\n");
    // Renamed in capitals only, on a disk that ignores them: the old file answers to the new name.
    if (disk !== c.was && !(c.was === null && gone.has(low(c.path)))) return null;
  }
  return out.filter(c => c.text !== c.was);
}
function save(a, changes) {
  const write = changes.filter(c => c.text !== null), remove = changes.filter(c => c.text === null);
  // The versions first, then the new files, then the old ones away: stopped halfway, nothing is in neither place.
  for (const c of changes) if (c.was !== null) keepVersion(a.root, c.path);
  const move = new Set(write.map(c => low(c.path)));
  for (const c of remove) if (move.has(low(c.path))) rmSync(inside(a.root, c.path));
  for (const c of write) {
    const full = inside(a.root, c.path);
    mkdirSync(dirname(full), {recursive: true});
    writeFileSync(full + ".tmp", c.text);
    renameSync(full + ".tmp", full);
  }
  for (const c of remove) if (!move.has(low(c.path))) rmSync(inside(a.root, c.path));
}

/* Which command changed which files, beside the config: 500 lines, names only. */
function log(line) {
  const file = join(dirname(CONFIG), "cli.log");
  try {
    mkdirSync(dirname(file), {recursive: true});
    const had = (readOr(file, "") || "").split("\n").filter(Boolean);
    if (had.length >= 500) writeFileSync(file, had.slice(-400).join("\n") + "\n");
    appendFileSync(file, line + "\n");
  } catch (_) {}                                   // a log that fails must not fail the save
}

function change(config, folder, opts, cmd, args) {
  for (let tries = 0; tries < 4; tries++) {
    const a = openArea(config, folder), done = WRITE[cmd](a, args, opts), changes = changesOf(a);
    if (!changes) continue;
    if (!opts["dry-run"]) {
      save(a, changes);
      log([new Date().toLocaleString("sv-SE"), process.env.GTD_AGENT || "-", a.name, cmd, changes.map(c => (c.text === null ? "-" : c.was === null ? "+" : "~") + c.path).join(", ")].join("\t"));
    }
    const seen = changes.filter(c => !a.hidden.page(c.path)), rest = changes.length - seen.length;
    const files = seen.map(c => (c.text === null ? "removed " : c.was === null ? "new     " : "changed ") + c.path);
    if (rest) files.push(`changed ${rest} private page${rest > 1 ? "s" : ""}`);
    return {...done, dryRun: !!opts["dry-run"], files, text: (opts["dry-run"] ? "Dry run, nothing written.\n" : "") + done.text +
      (files.length > 12 ? `\n  ${files.length} files changed` : files.map(f => "\n  " + f).join(""))};
  }
  stop("The page keeps changing on disk. Nothing was written; try again in a moment.");
}

/* ---------- the command line ---------- */

function parseArgs(argv) {
  const opts = {}, args = [], flags = new Set(["json", "dry-run", "note", "help"]);
  const named = new Set(["area", "vault", "limit", "project", "context", "state", "due", "to", "outcome"]);
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--") { args.push(...argv.slice(i + 1)); break; }
    const m = /^--([a-z-]+)(?:=([\s\S]*))?$/.exec(argv[i]);
    if (!m) { args.push(argv[i]); continue; }
    if (flags.has(m[1])) opts[m[1]] = true;
    else if (named.has(m[1])) opts[m[1]] = m[2] ?? argv[++i] ?? stop("--" + m[1] + " needs a value.");
    else stop("No option --" + m[1] + ". See: grouptodo help");
  }
  if (opts.limit !== undefined && !((opts.limit = Math.floor(Number(opts.limit))) > 0)) stop("--limit is a number above 0.");
  return {opts, args};
}

function main(argv) {
  const {opts, args} = parseArgs(argv), cmd = args.shift();
  if (!cmd || cmd === "help" || opts.help) return {text: HELP.trimEnd()};
  const config = readConfig();
  if (cmd === "areas") {
    const areas = Object.entries(config.areas || {}).map(([name, dir]) => ({name, folder: resolve(home(dir))}));
    return {areas, text: areas.map(x => `${x.name}  ${x.folder}`).join("\n") || "None. List them in " + CONFIG + ", or give --vault DIR."};
  }
  if (!Object.hasOwn(READ, cmd) && !Object.hasOwn(WRITE, cmd)) stop("No command " + cmd + ". See: grouptodo help");
  const folder = folderOf(config, opts);
  if (Object.hasOwn(WRITE, cmd)) return withLock(folder.root, () => change(config, folder, opts, cmd, args));
  const {text, ...data} = READ[cmd](openArea(config, folder), args, opts);
  return opts.json ? data : {text};
}

const asJson = process.argv.includes("--json");
try {
  const r = main(process.argv.slice(2));
  process.stdout.write((asJson ? JSON.stringify(r, null, 1) : r.text) + "\n");
} catch (e) {
  if (asJson) process.stdout.write(JSON.stringify({error: e.message}) + "\n");
  process.stderr.write((e instanceof Stop ? e.message : "This is a fault in grouptodo-cli, and nothing was written unless it says so above.\n" + e.stack) + "\n");
  process.exitCode = 1;
}
