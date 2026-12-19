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

   Text you pasted under a line, and every folded note, is not printed or
   searched either: "Pasted text (not shown)". "showPasted": true in the config
   file prints it. Only for a config that nothing but a local AI uses.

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
  stats                         how many: tasks by state, projects by status, pages by kind, next actions by context
  stats done|added|open         finished or added in a span, or open now, counted by context
      --by context|project|area|goal|person|org|who|state|day|week|month
                                (person: named on the task; who: finished or added it)
      --context NAME  --project REF  --list (the tasks too)
  stats mentions [KIND...]      who and what your Journal links to in a span: people and orgs, or
                                contexts, projects, areas, goals
      --span today|yesterday|week|last-week|month|last-month|year|last-year|all, or 14d
      --since 2026-10-01  --until 2026-10-31        without any: the last 30 days
  review [STEP]                 the Weekly review: where you are, and what the step asks about.
                                STEP is its number; without one, the first step not done
  about WORDS                   how GroupToDo works, from the app's own help

Write
  add "TEXT"                    a task on today's page, read as the app reads it:
                                "Call Ola @phone tomorrow"
      --to REF  --due DATE  --note (a plain line, not a task)  --in ID (under that line)
      --under TEXT              an email or other text kept under it, word for word, in a folded note
  outline "LINES"               lines inside lines, in one go, each two spaces further in than the one it
                                is under. One that starts with TODO, DOING, WAIT or DONE is a task, any other a note
      --to REF (else today's page)  --in ID (under that line)
  under ID --under TEXT         an email or other text, kept word for word under a line that is there
  done ID                       tick a task off; a repeating one gets its next
  state ID TODO|DOING|WAIT|DONE|CANCELLED
  context ID NAME|none          where or with what: "context t1a2b3c home". One you already have
  due ID DATE|none              DATE is 2026-10-05, or words: tomorrow, friday
  new REF [--outcome TEXT]      a page; its folder is its kind: "1/Fix sink", "p/Name", "z/Note"
  set REF KEY VALUE             a page property; an empty VALUE takes it away
  rename REF "NEW NAME"         and every link to it
  move REF 1|2|3|0|-            a project's status
  delete REF                    kept in .history, see restore
  restore REF [NUMBER]          an earlier version, the newest unless a number from history

Checklists
  checklists                    the checklists, and when they come round
  checklist NAME                its items. The Weekly review's steps have items too: --step NUMBER
  check-add NAME "ITEM"         one more item, last      (--step NUMBER for "Weekly review")
  check-remove NAME "ITEM"      an item away, with the lines under it

Ask for an update
  ask NAME [ID...]              drafts the email the app writes: what they owe you and what you have to
                                ask them, all of it or only the lines named. It is never sent from here.
      --about WORDS (only the lines with these words)  --question TEXT (for one line)
      --no-notes (leave out the lines under a task)  --lang en|sv|no|da|de
      --address EMAIL (theirs)  --from EMAIL (yours)  both kept on the person's page
  asked NAME ID...              you sent it: the lines are marked asked, and your questions wait on them

Weekly review
  reviewed REF|ID               looked at and still on: a project, or a next action
  clarify ID note|todo|wait|someday|done     what a loose Journal line is
  dump "TEXT"                   one thing off your mind, under today's Mind dump
  hold REF DATE|open|none       a project out of sight until a day, or with no date
  review-tick STEP [off]        a step done
  review-restart                start over: no step done. What you answered this week stays answered
  review-done                   the whole review done; the next one starts from the top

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
    stampAuthor, assignBlock, ensureDefaultTemplates, todayISO, dueDate, clearMemo,
    reviewSteps, reviewTicks, reviewTickRecord, setReviewTick, writeReviewTrackers, REVIEW_LIST_PATH, REVIEW_STEPS, reviewProjectDeck, reviewSomedayDeck, projectActions, projectHold,
    HOLD_OPEN, setProjectHold, outcomeOf, runTemplateRules, todayStamp, dateIn, dateDiffDays, shiftISO, setSetting, getSetting, settingsPage, reviewNextAfter,
    waitingRows, waitAgeDays, askedDays, isWaitLate, unfinishedPast, actDeck, actReviewedThisWeek, actStampReviewed, upcomingBirthdays, reflectLog,
    clarifyDeck, clKey, clDeal, clStampIfDone, dayCandidate, CL_ANSWERS, addMindDumpLine, mindDumpHead, CATCHUP_CAPTURED, CFG, isLate, HELP,
    askLinesFor, askItem, askMail, askNote, askContextOf, askQuestionParts, askProjectOf, emailOf, setEmailOf, setBlockProp, blockProp, nowStamp, waitOnAsked, samePerson,
    ASKED_PROP, ASK_Q_PROP, ASK_NOTE, checklistPages, canSchedule, isRoutine, isAsNeeded, cadenceOf, routineSummary, addReviewSub, ensureReviewList, ownReviewList,
    parseOutlineText, completedSinceHere, allLeafActions, isMessage, isArchived, addedDate, blockContext, areaOfProject, goalOfProject, orgOfBlock, nearestProjectAncestor,
    assigneeOf, journalOwner, journalOwnerOf, isHorizonPage, ASSIGN_PROP})`, ctx);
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

/* ---------- pasted text and folded notes (#571) ----------
   Somebody else's words, kept to be read in the app. A reading command works on
   pages without them, so that a search cannot tell what is in one either. A
   command that writes needs the whole page, and has its answer cleaned. */
const PASTED = /^Pasted text: /, FOLD = /^\s*```.*\bfolded\b/, NOT_SHOWN = "Pasted text (not shown)", NOTE_NOT_SHOWN = "(folded note, not shown)";
function withoutPasted(a) {
  lineIds(a);                                      // an id is made from the line's own words
  const strip = (body, all) => {
    const out = [];
    for (let i = 0; i < body.length; i++) {
      if (!FOLD.test(body[i]) && !(all && /^\s*```/.test(body[i]))) { out.push(body[i]); continue; }
      while (++i < body.length && !/^\s*```/.test(body[i]));
      if (!all) out.push(NOTE_NOT_SHOWN);
    }
    return out;
  };
  for (const page of a.app.V.pages.values()) a.app.walkBlocks(page.blocks, b => {
    const pasted = PASTED.test(b.title || "");
    if (b.body) b.body = strip(b.body, pasted);
    if (pasted) b.title = NOT_SHOWN;
  });
  a.app.clearMemo();
  return a;
}
const cleaned = x => typeof x === "string" ? x.replace(/```[^\n`]*\bfolded\b[\s\S]*?(?:```|$)/g, NOTE_NOT_SHOWN).replace(/Pasted text: [^\n]*/g, NOT_SHOWN)
  : Array.isArray(x) ? x.map(cleaned) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, cleaned(v)])) : x;
let clean = cleaned;                               // until a config says otherwise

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

/* ---------- how many ----------
   Counted the way the app's own lists and Report count: a checklist is not
   work, a finished task has the day it was ticked off, and one without a stamp
   on a day page has that day. What is private is in no number. */

const STATUS_WORD = {"1": "active", "2": "someday", "3": "waiting", "0": "completed", "-": "cancelled"};
const KIND_WORD = {area: "areas", goal: "goals", horizon: "horizons", person: "people", org: "organisations", context: "contexts", zettel: "notes",
  page: "other pages", checklist: "checklists", review: "reviews", recipe: "recipes", email: "emails", journal: "journal days"};
const MENTION_KINDS = {people: ["p"], orgs: ["o"], contexts: ["c"], projects: Object.keys(STATUS_WORD), areas: ["a"], goals: ["g"]};
const PRIVATE = "(private)";

/* A span is whole days, both ends in it. */
function spanOf(a, o) {
  const {app} = a, today = app.todayISO(), shift = app.shiftISO;
  if (o.span && (o.since || o.until)) stop("Give --span, or --since and --until.");
  const day = t => low(t) === "today" ? today : low(t) === "yesterday" ? shift(today, -1) : /^\d{4}-\d{2}-\d{2}$/.test(t) ? dateFrom(a, t) : stop("Not a day: " + t + ". Use 2026-10-05, today or yesterday.");
  if (o.since || o.until) {
    const from = o.since ? day(o.since) : "0000-01-01", to = o.until ? day(o.until) : today;
    return from <= to ? {from, to} : stop(o.until ? "--since is after --until." : "--since is in the future.");
  }
  const word = low(o.span || "30d"), back = /^(\d{1,5})d$/.exec(word), monday = shift(today, -((new Date(today + "T12:00:00Z").getUTCDay() + 6) % 7));
  const month = today.slice(0, 8) + "01", year = today.slice(0, 4), before = shift(month, -1);
  if (back && Number(back[1]) > 0) return {from: shift(today, 1 - Number(back[1])), to: today};
  return {today: {from: today, to: today}, yesterday: {from: shift(today, -1), to: shift(today, -1)}, week: {from: monday, to: today},
    "last-week": {from: shift(monday, -7), to: shift(monday, -1)}, month: {from: month, to: today}, "last-month": {from: before.slice(0, 8) + "01", to: before},
    year: {from: year + "-01-01", to: today}, "last-year": {from: (year - 1) + "-01-01", to: (year - 1) + "-12-31"}, all: {from: "0000-01-01", to: "9999-12-31"}}[word]
    || stop("--span is today, yesterday, week, last-week, month, last-month, year, last-year, all, or days such as 14d.");
}
const spanText = s => s.from === "0000-01-01" ? s.to === "9999-12-31" ? "at any time" : "up to " + s.to : s.from === s.to ? "on " + s.from : `from ${s.from} to ${s.to}`;

/* What a link is called in a count. A private page's name is never told, also
   when only a link to it is left. */
function nameOf(a, ref) {
  const path = a.app.findExistingPage(ref) || a.app.resolveWikiPath(ref);
  return a.hidden.page(path) ? PRIVATE : a.app.pageRef(path);
}
const linksOn = (a, b) => a.app.linksIn([b.title, ...(b.body || [])].join("\n"));

/* A project's own area, goal and organisation, unless the project is private:
   then they are as private as it is. */
const ofProject = (a, r, read) => !r.projectPath ? "" : a.hidden.page(r.projectPath) ? PRIVATE : read(r.projectPath) || "";
function areaOfRow(a, r) {
  const x = ofProject(a, r, a.app.areaOfProject);
  if (x) return x === PRIVATE ? x : nameOf(a, "a/" + x);
  if (a.app.pageKind(r.path) === "area") return a.app.pageRef(r.path);
  for (let b = r.block; b; b = b._parent) { const l = a.app.linksIn(b.title).find(l => /^a\//i.test(l)); if (l) return nameOf(a, l); }
  return "(no area)";
}

const GROUP = {
  context: (a, r) => [r.context ? nameOf(a, "c/" + r.context).replace(/^c\//, "@") : "(no context)"],
  project: (a, r) => [r.projectPath && a.app.statusDirOf(r.projectPath) ? a.hidden.page(r.projectPath) ? PRIVATE : a.app.pageRef(r.projectPath) : "(no project)"],
  area: (a, r) => [areaOfRow(a, r)],
  goal: (a, r) => { const x = ofProject(a, r, a.app.goalOfProject); return [!x ? "(no goal)" : x === PRIVATE ? x : nameOf(a, "g/" + x)]; },
  person: (a, r) => {
    const names = linksOn(a, r.block).filter(l => /^p\//i.test(l)).concat(r.assignee ? ["p/" + r.assignee] : []).map(l => nameOf(a, l));
    return names.length ? [...new Set(names)] : ["(nobody named)"];
  },
  org: (a, r) => { const shut = r.projectPath && a.hidden.page(r.projectPath), x = a.app.orgOfBlock(r.path, r.block, shut ? null : r.projectPath); return [x ? nameOf(a, "o/" + x) : shut ? PRIVATE : "(no organisation)"]; },
  who: (a, r) => [r.who ? nameOf(a, "p/" + r.who).replace(/^p\//, "") : "(not known)"],
  state: (a, r) => [r.block.state],
  day: (a, r) => [r.when || "(no date)"],
  week: (a, r) => [r.when ? "week of " + a.app.shiftISO(r.when, -((new Date(r.when + "T12:00:00Z").getUTCDay() + 6) % 7)) : "(no date)"],
  month: (a, r) => [r.when ? r.when.slice(0, 7) : "(no date)"],
};
const byCount = (x, y) => y.count - x.count || (x.name < y.name ? -1 : 1);
const countLine = g => `  ${String(g.count).padStart(5)}  ${g.name}`;

/* Tasks written in the span. Without its Added:: stamp, a line on a day page
   was written that day. */
function addedRows(a) {
  const {app} = a, out = [];
  for (const [path, page] of app.V.pages) {
    if (app.isStencilPath(path) || app.isArchived(path)) continue;
    const day = app.isJournalPath(path) ? app.dateIn(app.baseName(path)) : null;
    for (const b of app.flattenBlocks(page.blocks)) {
      if (!b.state || app.isMessage(b)) continue;
      out.push({path, block: b, when: app.addedDate(b) || day, who: app.blockProp(b, "by") || app.journalOwnerOf(path) || "",
        context: app.blockContext(b), assignee: app.assigneeOf(b, page), projectPath: app.projectOfBlock(path, b)});
    }
  }
  return out;
}

function countTasks(a, what, o) {
  const {app, hidden} = a, by = low(o.by || "context"), ctx = o.context && bare(o.context).replace(/^c\//i, "").replace(/^@/, "");
  if (!Object.hasOwn(GROUP, by)) stop("--by is one of: " + Object.keys(GROUP).join(", ") + ".");
  if (what === "open" && (o.span || o.since || o.until)) stop("Open is as it is now. For a span, use stats added or stats done.");
  if (what === "open" && ["who", "day", "week", "month"].includes(by)) stop("Open tasks have no " + by + " here. Use stats added.");
  if (ctx) {
    const have = [...new Set(app.contextList().concat(app.completedSinceHere("0000-01-01").filter(r => r.context && !hidden.page(r.path) && !hidden.line(r.block)).map(r => r.context)))]
      .filter(c => nameOf(a, "c/" + c) !== PRIVATE);
    if (!have.some(c => low(c) === low(ctx) || low(c).startsWith(low(ctx) + "/"))) stop("You have no context called " + ctx + ". There is: " + (have.join(", ") || "none") + ".");
  }
  const span = what === "open" ? null : spanOf(a, o), inProject = o.project && findPage(a, o.project);
  const raw = what === "open" ? app.leafActions() : what === "added" ? addedRows(a) : app.completedSinceHere("0000-01-01");
  const mine = raw.filter(r => !hidden.page(r.path) && !hidden.line(r.block) && (!inProject || r.path === inProject || r.projectPath === inProject) &&
    (!ctx || !!r.context && app.inContext({context: low(r.context)}, low(ctx)) || !!r.context && app.inContext(r, ctx)));
  const rows = span ? mine.filter(r => r.when && r.when >= span.from && r.when <= span.to) : mine;
  const undated = span ? mine.filter(r => !r.when).length : 0, counts = new Map();
  for (const r of rows) for (const n of GROUP[by](a, r)) counts.set(n, (counts.get(n) || 0) + 1);
  const groups = [...counts].map(([name, count]) => ({name, count}));
  groups.sort(["day", "week", "month"].includes(by) ? (x, y) => x.name < y.name ? -1 : 1 : byCount);
  const closed = what !== "done" || ctx || inProject ? [] : app.projectsIn("0").filter(p => !hidden.page(p) && !app.isArchived(p))
    .map(p => ({ref: app.pageRef(p), day: app.dateIn(String(app.V.pages.get(p).props.completed || ""))}));
  const projectsFinished = closed.filter(p => p.day && p.day >= span.from && p.day <= span.to).map(p => p.ref), noDay = closed.filter(p => !p.day).length;
  const whose = span && by !== "who" ? new Map() : null;
  if (whose) for (const r of rows) { const n = GROUP.who(a, r)[0]; whose.set(n, (whose.get(n) || 0) + 1); }
  const tasks = o.list ? rows.slice().sort((x, y) => (x.when || "") < (y.when || "") ? -1 : 1)
    .map(r => ({id: lineIds(a).of.get(r.block), when: r.when || null, state: r.block.state, title: r.block.title, page: app.pageRef(r.path)})) : undefined;
  const head = {open: "Open next actions", done: "Finished", added: "Added"}[what] + (span ? " " + spanText(span) : "") + `: ${rows.length} task${rows.length === 1 ? "" : "s"}` + (ctx ? " in @" + ctx : "") + (inProject ? " in " + app.pageRef(inProject) : "");
  const several = by === "person" && groups.reduce((n, g) => n + g.count, 0) > rows.length;
  return {what, span, by, total: rows.length, undated, groups, projectsFinished, projectsUndated: noDay, whose: whose && Object.fromEntries(whose), tasks, text: [head,
    rows.length && `By ${by}${several ? " (a task that names two people counts for both)" : ""}:\n` + cut(groups, o, countLine),
    projectsFinished.length && `Projects finished: ${projectsFinished.length}\n` + cut(projectsFinished, o, p => "  " + p),
    tasks && tasks.length && "Tasks:\n" + cut(tasks, o, t => `  ${t.id}  ${t.when ? t.when + "  " : ""}${t.state}  ${t.title}  | ${t.page}`),
    whose && [...whose.keys()].filter(n => n !== "(not known)").length > 1 && "Not only yours: " + [...whose].map(([n, c]) => n + " " + c).join(", "),
    undated && `Not counted: ${undated} task${undated === 1 ? "" : "s"} with no date.`, noDay && `Not listed: ${noDay} completed project${noDay === 1 ? "" : "s"} with no date.`].filter(Boolean).join("\n")};
}

/* Links on the lines of your own day pages. A line counts once for a name,
   however often it is on it; a name written without a link is not seen. */
function countMentions(a, kinds, o) {
  const {app, hidden} = a, span = spanOf(a, o), want = kinds.length ? kinds.map(low) : ["people", "orgs"], found = new Map();
  const odd = want.find(k => !Object.hasOwn(MENTION_KINDS, k));
  if (odd !== undefined) stop("No kind " + odd + ". There is: " + Object.keys(MENTION_KINDS).join(", ") + ".");
  const starts = new Set(want.flatMap(k => MENTION_KINDS[k]));
  for (const [path, page] of app.V.pages) {
    const day = app.isJournalPath(path) && app.dateIn(app.baseName(path)), owner = day && app.journalOwnerOf(path);
    if (!day || day < span.from || day > span.to || hidden.page(path) || owner && owner !== app.journalOwner()) continue;
    app.walkBlocks(page.blocks, b => {
      if (hidden.line(b)) return;
      const names = linksOn(a, b).concat(app.linksIn(String(app.blockProp(b, app.ASSIGN_PROP) || ""))).filter(l => l.includes("/")).map(l => nameOf(a, l));
      for (const name of new Set(names)) {
        if (name === PRIVATE || !starts.has(name.split("/")[0])) continue;
        const f = found.get(name) || {name, count: 0, on: new Set()};
        f.count++; f.on.add(day); found.set(name, f);
      }
    });
  }
  const groups = [...found.values()].map(f => ({name: f.name, count: f.count, days: f.on.size, last: [...f.on].sort().pop()})).sort(byCount);
  return {what: "mentions", span, kinds: want, groups, text: `Linked in your Journal ${spanText(span)}, lines for each name:` +
    (groups.length ? "\n" + cut(groups, o, g => countLine(g) + `  (${g.days} day${g.days === 1 ? "" : "s"}, last ${g.last})`) : "\nNone.")};
}

function countAll(a, o) {
  const {app, hidden} = a, today = app.todayISO(), week = app.shiftISO(today, 7), seen = [...app.V.pages.keys()].filter(p => !hidden.page(p));
  const tasks = Object.fromEntries(app.TODO_STATES.map(s => [s, 0])), pages = {}, projects = {};
  for (const path of seen) {
    const kind = app.pageKind(path);
    if (kind !== "project" && kind !== "verb") { const k = KIND_WORD[kind] || KIND_WORD.page; pages[k] = (pages[k] || 0) + 1; }
    if (!app.isStencilPath(path)) app.walkBlocks(app.V.pages.get(path).blocks, b => { if (b.state in tasks && !hidden.line(b) && !app.isMessage(b)) tasks[b.state]++; });
  }
  for (const [code, word] of Object.entries(STATUS_WORD)) projects[word] = app.projectsIn(code).filter(p => !hidden.page(p)).length;
  const mine = list => list.filter(t => !hidden.page(t.path) && !hidden.line(t.block)), next = mine(app.leafActions());
  const nextActions = {total: next.length, overdue: next.filter(t => t.due && t.due < today).length, "due today": next.filter(t => t.due === today).length,
    "due in the next 7 days": next.filter(t => t.due > today && t.due <= week).length, onHold: mine(app.allLeafActions()).length - next.length};
  const contexts = countTasks(a, "open", {}).groups, row = x => Object.entries(x).map(([k, v]) => `${k} ${v}`).join(", ");
  const {total, onHold, ...due} = nextActions;
  return {tasks, nextActions, projects, pages, contexts, text: [`Tasks written anywhere, by state: ${row(tasks)}`,
    `Open next actions (what Next and Waiting for are made of): ${total}. Of these, ${row(due)}. On hold, not counted: ${onHold}`,
    `Projects: ${row(projects)}`, `Pages: ${row(pages)}`, "Open next actions by context:\n" + (cut(contexts, o, countLine) || "  none")].join("\n")};
}

READ.stats = (a, [what, ...rest], o) => {
  if (!what) {
    const odd = ["by", "span", "since", "until", "context", "project", "list"].find(k => o[k] !== undefined);
    if (odd) stop("--" + odd + " goes with stats done, added, open or mentions.");
    return countAll(a, o);
  }
  if (low(what) === "mentions") {
    const odd = ["by", "context", "project", "list"].find(k => o[k] !== undefined);
    if (odd) stop("--" + odd + " does not go with stats mentions.");
    return countMentions(a, rest, o);
  }
  if (!["done", "added", "open"].includes(low(what)) || rest.length) stop("stats alone, or stats done, added, open or mentions. See: grouptodo help");
  return countTasks(a, low(what), o);
};

/* ---------- the Weekly review ----------
   The same steps, decks and ticks as the app's own (#508), one step at a time,
   so a review begun here goes on there and the other way round. */

/* Steps are numbered through the whole review. A list of your own that is
   private is not printed: a step the app knows by its door has the app's
   words, any other is only a number. */
function stepsOf(a) {
  const {app, hidden} = a, shut = hidden.page(app.REVIEW_LIST_PATH), ticks = app.reviewTicks();
  const built = app.REVIEW_STEPS.flatMap(g => g[1]);
  return app.reviewSteps().flatMap(g => g.steps.map(s => ({s, part: g.title}))).map(({s, part}, i) => {
    const known = shut && built.find(b => s.doors.length && b[0].includes("[[go/" + s.doors[0] + "]]"));
    const says = !shut ? {title: s.text, note: s.note, subs: s.subs.map(x => x.text)}
      : {title: known ? known[0].replace(/\s*\[\[go\/[^\]]+\]\]/g, "") : "a private step", note: known ? known[1] : "", subs: []};
    return {number: i + 1, part: shut ? "" : part, ...says, done: ticks.has(s.key), step: s};
  });
}
function stepAt(a, want, steps = stepsOf(a)) {
  const w = low(want);
  return steps.find(s => String(s.number) === w) || (w.length > 2 && steps.find(s => low(s.title).includes(w))) ||
    stop("No step " + want + ". They are 1 to " + steps.length + ": see review.");
}

/* What each door of a step asks about: rows, how a row reads, and the commands
   that answer it. Rows already answered this week are not in it. */
const ago = n => n == null ? "never" : n === 0 ? "today" : n + (n === 1 ? " day ago" : " days ago");
function projectCard(a, r) {
  const {app, hidden} = a, props = app.V.pages.get(r.path).props;
  const acts = app.projectActions(r).filter(t => !hidden.page(t.path) && !hidden.line(t.block)).map(t => taskRow(a, t));
  const seen = app.dateIn(props.reviewed || ""), hold = app.projectHold(r.path);
  return {ref: app.pageRef(r.path), outcome: app.outcomeOf(r.path), reviewed: seen ? app.dateDiffDays(seen, app.todayISO()) : null, hold,
    next: acts.filter(t => t.state !== "WAIT"), waiting: acts.filter(t => t.state === "WAIT")};
}
const projectLine = p => [p.ref + (p.hold ? "  (on hold, no date)" : "") + "  reviewed " + ago(p.reviewed), "  outcome: " + (p.outcome || "NONE"),
  ...(p.next.length ? p.next.slice(0, 4).map(t => "  next: " + taskLine(t)) : ["  next: NONE"]), ...p.waiting.slice(0, 3).map(t => "  waiting: " + taskLine(t))].join("\n");

function doorRows(a, door) {
  const {app, hidden} = a, today = app.todayISO();
  const seen = r => !hidden.page(r.path) && !(r.block && hidden.line(r.block));
  const deck = d => d.left.filter(seen).map(r => projectCard(a, r));
  switch (door) {
    case "days": {
      // Today's mind dump is asked about in the same review, as in the app.
      const dump = app.mindDumpHead(false);
      if (dump) app.PREF.set(app.CATCHUP_CAPTURED, JSON.stringify({day: today, keys: dump.head.children.map(b => app.clKey(dump.path, b))}));
      return {head: "Journal lines not decided on", line: l => `${l.id}  ${l.line}  | ${l.page}` + (l.under ? "  under: " + l.under : ""),
        how: "clarify ID note|todo|wait|someday|done",
        rows: app.clarifyDeck().filter(seen).map(r => ({id: lineIds(a).of.get(r.block), line: r.block.title, page: app.pageRef(r.path), under: r.trail.at(-1) || null}))};
    }
    case "actions": return {head: "Next actions to look at", line: taskLine, how: "reviewed ID (still mine to do), done ID, state ID WAIT|CANCELLED, due ID DATE",
      rows: app.actDeck().filter(t => seen(t) && !app.actReviewedThisWeek(t)).map(t => taskRow(a, t))};
    case "weeks": return {head: "Unfinished from past days and weeks", line: taskLine, how: "done ID, due ID DATE, state ID CANCELLED",
      rows: app.unfinishedPast().map(x => x.a).filter(seen).map(t => taskRow(a, t))};
    case "agenda": {
      const end = app.shiftISO(today, 28);
      const born = app.upcomingBirthdays(28).filter(b => !b.path || !hidden.page(b.path)).map(b => ({birthday: b.name}));
      return {head: "Dated in the next 4 weeks", line: t => t.birthday ? "birthday: " + t.birthday : taskLine(t), how: "add \"TEXT\" --due DATE for what needs preparing", look: true,
        rows: born.concat(app.leafActions().filter(t => seen(t) && t.due && t.due >= today && t.due <= end).sort((x, y) => x.due.localeCompare(y.due)).map(t => taskRow(a, t)))};
    }
    case "waiting": return {head: "Waiting for", look: true, how: "done ID (got it), due ID DATE, add \"Ask NAME about ...\"",
      line: t => taskLine(t) + `  (${t.age == null ? "" : t.age + " days, "}${t.asked == null ? "never asked" : "asked " + ago(t.asked)}${t.late ? ", LATE" : ""})`,
      rows: app.waitingRows().filter(seen).map(t => ({...taskRow(a, t), age: app.waitAgeDays(t), asked: app.askedDays(t.block), late: app.isWaitLate(t)}))
        .sort((x, y) => y.late - x.late || (y.age ?? -1) - (x.age ?? -1))};
    case "solitaire": return {head: "Active projects not reviewed this week", line: projectLine, rows: deck(app.reviewProjectDeck()),
      how: "reviewed REF (keep going), add \"NEXT ACTION\" --to REF, set REF outcome TEXT, hold REF DATE|open, move REF 2 (someday), move REF 0 (done)"};
    case "duel": case "holdduel": return {head: "Someday/Maybe and on hold, not looked at this week", line: projectLine, rows: deck(app.reviewSomedayDeck()),
      how: "reviewed REF (not yet), move REF 1 (start it now), hold REF none (off hold), move REF - (let it go)"};
    case "checklists": return {head: "Checklists with a rhythm", line: l => `${l.ref}  ${l.when}`, how: "page REF to read one", look: true,
      rows: app.checklistPages().filter(p => !hidden.page(p) && app.canSchedule(p) && app.isRoutine(p) && !app.isAsNeeded(app.cadenceOf(p)))
        .map(p => ({ref: app.pageRef(p), title: app.pageTitle(p), when: app.routineSummary(p)}))};
    case "today": {
      const dump = app.mindDumpHead(false);
      return {head: "On your mind so far", line: l => "- " + l.line, how: "dump \"TEXT\", one for each thing", look: true,
        rows: dump ? dump.head.children.filter(b => !hidden.line(b)).map(b => ({line: b.title})) : []};
    }
    case "reflect": return {head: "Events and feelings this week", line: l => `${l.day}  ${l.line}`, how: "add \"TEXT\" --note", look: true,
      rows: app.reflectLog().filter(d => !hidden.page(d.path)).flatMap(d => d.items.filter(b => !hidden.line(b)).map(b => ({day: d.day, line: b.title})))};
    case "capture": return {head: "", rows: [], line: String, how: "add \"TEXT\", or new \"2/NAME\" for a someday project", look: true};
    default: return null;
  }
}
function reviewOf(a, want, o) {
  const {app} = a, steps = stepsOf(a), left = steps.filter(s => !s.done);
  const said = ({step, ...s}) => s, last = app.dateIn(app.getSetting("last_review") || "");
  const now = want ? stepAt(a, want, steps) : left[0] || null;
  const list = steps.map(s => `${s.done ? "x" : " "} ${String(s.number).padStart(2)}  ${s.title}`).join("\n");
  const started = left.length < steps.length && app.reviewTickRecord().day || null, age = started ? app.dateDiffDays(started, app.todayISO()) : 0;
  const top = `Weekly review: ${steps.length - left.length} of ${steps.length} steps done. Last finished: ${last || "never"}.` +
    (started ? ` Begun ${ago(age)}.` : "") + (age >= app.CFG.reviewEveryDays ? " Those ticks are old: ask whether to go on or start over (review-restart)." : "");
  const base = {last, started, total: steps.length, doneSteps: steps.length - left.length, steps: steps.map(said)};
  if (!now) return {...base, step: null, text: `${top}\n\nEvery step is done. Finish with: review-done`};
  // Two doors that open on one list (someday and on hold) are one list.
  const groups = [], heads = new Set();
  for (const d of now.step.doors) { const g = doorRows(a, d); if (g && !heads.has(g.head)) { heads.add(g.head); groups.push(g); } }
  const n = o.limit || 5, asks = groups.reduce((sum, g) => sum + (g.look ? 0 : g.rows.length), 0);
  const next = app.reviewNextAfter(now.step, steps.map(s => s.step), new Set(steps.filter(s => s.done).map(s => s.step.key)));
  const after = next ? steps.find(s => s.step.key === next.key).number : null;
  const text = [want ? top : top + "\n" + list, `Step ${now.number} of ${steps.length}: ${now.title}${now.done ? " (done)" : ""}` + (now.note ? "\n" + now.note : ""),
    now.subs.length ? now.subs.map(x => "- " + x).join("\n") : "",
    ...groups.map(g => (g.head ? `${g.head}: ${g.rows.length}\n` : "") + (g.rows.length ? cut(g.rows, {limit: n}, g.line) + "\n" : "") + "Answer with: " + g.how),
    (asks ? asks + " left on this step. " : "") + `When it is done: review-tick ${now.number}` + (after ? `, then review ${after}` : ", then review-done")].filter(Boolean).join("\n\n");
  return {...base, step: {...said(now), left: asks, next: after, groups: groups.map(g => ({head: g.head, how: g.how, count: g.rows.length, rows: g.rows.slice(0, n)}))}, text};
}
READ.review = (a, [want], o) => reviewOf(a, want, o);

/* The app's own help, so an assistant explains this app and not GTD in general. */
READ.about = (a, words, o) => {
  const topics = Object.entries(a.app.HELP), plain = s => Array.isArray(s) ? s[0] : s;
  const want = low(words.join(" ")).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2 && !/^(how|what|the|does|can|and|for|with)$/.test(w));
  if (!want.length) return {topics: topics.map(([id, t]) => ({id, title: t.title})), text: topics.map(([, t]) => `${t.title}: ${t.what}`).join("\n")};
  const hit = (text, w) => low(text).includes(w.replace(/s$/, ""));
  const score = ([id, t]) => want.reduce((n, w) => n + (hit(id + " " + t.title, w) ? 5 : 0) + ((t.words || []).some(x => hit(x, w)) ? 3 : 0) + (hit(t.what, w) ? 2 : 0) +
    (hit([...(t.steps || []), ...(t.more || [])].map(plain).join(" "), w) ? 1 : 0), 0);
  const best = topics.map(x => [score(x), x[1]]).filter(x => x[0]).sort((x, y) => y[0] - x[0]).slice(0, o.limit || 2).map(x => x[1]);
  const found = best.map(t => ({title: t.title, what: t.what, steps: (t.steps || []).map(plain), more: (t.more || []).map(plain)}));
  return {found, text: found.length ? found.map(t => [t.title, t.what, ...t.steps.map(s => "- " + s), ...t.more].join("\n")).join("\n\n") : "The help says nothing about that. The topics: about"};
};

/* ---------- checklists ---------- */
function checklistAt(a, name, o) {
  const {app, hidden} = a, want = low(bare(name)).replace(/^8\//, "");
  if (!want) stop("Which checklist? See checklists.");
  if (want === "weekly review") {
    if (hidden.page(app.REVIEW_LIST_PATH)) stop("No checklist called " + name + ".");
    if (!o.step) return {review: true, ref: "Weekly review", path: app.REVIEW_LIST_PATH};
    const s = stepAt(a, o.step);
    return {review: true, ref: "Weekly review, " + s.title, step: s.step, path: app.REVIEW_LIST_PATH};
  }
  if (o.step) stop("--step is for the Weekly review.");
  const all = app.checklistPages().filter(p => !hidden.page(p)), named = p => [app.pageTitle(p), app.baseName(p)].map(low);
  const same = all.filter(p => named(p).includes(want)), near = same.length ? same : all.filter(p => named(p).some(n => n.includes(want)));
  if (near.length !== 1) stop(near.length ? "Which checklist? " + near.map(app.pageRef).join(", ") : "No checklist called " + name + ". See checklists.");
  return {ref: app.pageRef(near[0]), path: near[0]};
}
const itemsOf = (a, list) => list.step ? list.step.subs.map(s => s.text) : list.review ? stepsOf(a).map(s => s.title)
  : a.app.V.pages.get(list.path).blocks.filter(b => b.title.trim() && !a.hidden.line(b)).map(b => b.title);
READ.checklists = (a, _, o) => {
  const {app, hidden} = a;
  const checklists = [{ref: "Weekly review", when: "weekly"}].concat(app.checklistPages().filter(p => !hidden.page(p) && p !== app.REVIEW_LIST_PATH && app.canSchedule(p))
    .map(p => ({ref: app.pageRef(p), when: app.routineSummary(p)})));
  return {checklists, text: cut(checklists, o, c => `${c.ref}  ${c.when}`)};
};
READ.checklist = (a, [name], o) => {
  const list = checklistAt(a, name, o), items = itemsOf(a, list);
  return {ref: list.ref, items, text: list.ref + "\n" + (items.map((t, i) => `${String(i + 1).padStart(2)}  ${t}`).join("\n") || "No items.")};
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

/* Text from outside, word for word, in a folded note box under a line. The fence
   keeps its dashes, TODOs and links from being read as lines of your own, and the
   line it hangs on is dealt with already, so Clarify does not ask what it is. */
function keepUnder(a, path, block, text) {
  const rows = String(text).replace(/\r\n?/g, "\n").split("\n").map(l => l.replace(/\s+$/, "").replace(/^(\s*)```/, "$1\'\'\'"));
  while (rows.length && !rows[0]) rows.shift();
  while (rows.length && !rows.at(-1)) rows.pop();
  if (!rows.length) stop("What text?");
  const head = rows.find(Boolean).replace(/[[\]`]/g, "").replace(/\s+/g, " ").trim();
  const b = a.app.newBlock({title: "Pasted text: " + (head.length > 80 ? head.slice(0, 79).trim() + "…" : head)});
  b.body = ["```folded", ...rows, "```"];
  (block.children || (block.children = [])).push(b);
  if (a.app.isJournalPath(path)) a.app.clDeal(path, b);
  a.app.touch(path);
  return `${rows.length} line${rows.length > 1 ? "s" : ""} of pasted text under it`;
}

/* Where a new line goes: under a line, on a page, or on today's. */
function placeFor(a, o) {
  const {app} = a;
  if (o.in && o.to) stop("Give --to a page, or --in a line. The line knows its page.");
  if (o.in) {
    const {path, block} = findLine(a, o.in);
    return {path, into: block.children || (block.children = []), where: `to ${app.pageRef(path)}, under ${PASTED.test(block.title) ? "a pasted text" : `"${block.title}"`}`};
  }
  if (!a.me && !o.to) stop("Whose day page? Set \"me\" in " + CONFIG + ".");
  const path = o.to ? findPage(a, o.to) : app.ensureJournal(app.todayISO());
  return {path, into: app.V.pages.get(path).blocks, where: "to " + app.pageRef(path)};
}

/* A to do from its words, as captureLine does it for the app's own capture
   box, on any page. A day in the words of one that is over is no deadline. */
function makeTask(a, path, into, text, props = {}, over = false) {
  const {app} = a, when = over ? null : app.parseWhen(text), marks = app.readMarks(when ? when.title : text);
  const title = app.linkKnownNames(marks.text.replace(/\s{2,}/g, " ").trim()), context = app.contextOf(title);
  if (context && !app.contextList().includes(context)) app.mergeLookalikeContext(context);
  const block = app.stampAuthor(app.newBlock({state: "TODO", title, props: {...props}}));
  into.push(block);
  if (when) app.applyWhen(block, {...when, title});
  if (marks.who) app.assignBlock(path, block, marks.who, true);
  return block;
}

/* An outline as the app's own reader takes it, when it is written the way an
   assistant writes one. What that reader would drop or bend is kept as a line,
   or refused in words. */
const KEEP = "\uE000";                             // holds "- Word:: text" together as a line of its own
function plainOutline(text) {
  const rows = text.replace(/\r\n?/g, "\n").replaceAll(KEEP, "").split("\n"), bulleted = rows.some(r => /^\s*[-*+]\s/.test(r));
  return rows.map(row => {
    if (/^\s*(?:[-*+]\s+)?```/.test(row)) stop("An outline cannot hold a ``` block. Put that text under a line: under ID --under TEXT.");
    const [, lead, dash, words] = /^(\s*)([-*+]\s+)?(.*)$/.exec(row);
    const said = words.replace(/^\[ ?\]\s+/, "TODO ").replace(/^\[[xX]\]\s+/, "DONE ").replace(/^(TODO|DOING|WAIT|HOLD|DONE|CANCELLED):(?!:)\s*/, "$1 ");
    if (dash) return lead + dash + (/^[\w-]+::/.test(said) ? KEEP : "") + said;
    if (bulleted && /^[\w-]+::(\s|$)/.test(said)) stop("Not a line of its own: " + said + ". Start it with a dash, or write a date in the words of the task.");
    return lead + (bulleted && /^(TODO|DOING|WAIT|HOLD|DONE|CANCELLED)\s/.test(said) ? "- " : "") + said;
  }).join("\n");
}

/* A note written under a line belongs to it: Clarify does not ask what it is. */
const partOfLine = (a, path, block) => { if (a.app.isJournalPath(path)) a.app.clDeal(path, block); };

const WRITE = {
  under(a, [id, ...words], o) {
    const {path, block} = findLine(a, id), kept = keepUnder(a, path, block, o.under ?? words.join(" "));
    return {text: `${block.title}, with ${kept}`};
  },
  add(a, words, o) {
    const {app} = a, text = words.join(" ").replace(/\s*[\r\n]+\s*/g, " ").trim();
    if (!text) stop("Add what?");
    const {path, into, where} = placeFor(a, o);
    let block;
    if (o.note) into.push(block = app.newBlock({title: text}));
    else {
      block = makeTask(a, path, into, text);
      if (o.due) app.setDue(block, dateFrom(a, o.due));
    }
    if (o.note && o.in) partOfLine(a, path, block);
    app.createLinkedPages(block.title);
    app.touch(path);
    const due = app.dueDate(block), kept = o.under === undefined ? "" : ", with " + keepUnder(a, path, block, o.under);
    return {text: `Added ${where}: ${block.state ? block.state + " " : ""}${block.title}${due ? "  due " + due : ""}${kept}`};
  },
  /* Lines inside lines. The app reads them, as it reads a pasted outline: a
     line with a state is a task, any other is a note. */
  outline(a, words, o) {
    const {app} = a;
    let text = words.join(" ");
    if (!/[\r\n]/.test(text) && /\\n\s*[-*+] /.test(text)) text = text.replace(/\\n/g, "\n").replace(/\\t/g, "\t");   // a shell that kept \n as two signs
    if (o.due || o.note || o.under !== undefined) stop("outline takes --to or --in only. Write a date in the words of its line.");
    const parsed = app.parseOutlineText(plainOutline(text)), all = [];
    if (!parsed.length) stop("Which lines? One on each row, the ones under another two spaces further in.");
    if (app.flattenBlocks(parsed).length > 300) stop("At most 300 lines at a time.");
    const {path, into, where} = placeFor(a, o);
    const put = (from, siblings, inside) => {
      for (const p of from) {
        const props = Object.fromEntries(Object.entries(p.props || {}).filter(([k]) => low(k) !== "id"));
        let b;
        p.title = p.title.replace(KEEP, "");
        if (p.state && !p.title) stop("A line says only " + p.state + ". What is the task?");
        if (p.state) {
          b = makeTask(a, path, siblings, p.title, props, /^(DONE|CANCELLED)$/.test(p.state));
          if (p.state !== "TODO") app.setBlockState(path, b, p.state, {nextNow: true});
        } else siblings.push(b = app.newBlock({title: p.title, props}));
        b.body = p.body || [];
        if (!b.state && inside) partOfLine(a, path, b);
        app.createLinkedPages(b.title);
        all.push(b);
        put(p.children || [], b.children, true);
      }
    };
    put(parsed, into, !!o.in);
    app.touch(path);
    a.ids = null;
    const lines = all.map(b => ({id: lineIds(a).of.get(b), state: b.state || null, line: b.title})), tasks = all.filter(b => b.state).length;
    return {lines, text: `Added ${where}: ${lines.length} line${lines.length > 1 ? "s" : ""}, ${tasks} task${tasks === 1 ? "" : "s"}: ${parsed.map(p => p.title.replace(KEEP, "")).join("; ").slice(0, 200)}` +
      lines.map(l => `\n  ${l.id}  ${l.state ? l.state + " " : ""}${l.line}`).join("")};
  },
  done: (a, [id]) => setState(a, id, "DONE"),
  state: (a, [id, state = ""]) => setState(a, id, state.toUpperCase()),
  context(a, [id, ...words]) {
    const {app} = a, {path, block} = findLine(a, id), want = words.join(" ").trim().replace(/^@/, "").replace(/^\[\[c\/([^\]]+)\]\]$/, "$1");
    if (!want) stop("Which context? Or none.");
    if (!block.state) stop("That line is a note, not a task.");
    const none = low(want) === "none", mine = app.contextList(), name = mine.find(c => low(c) === low(want));
    if (!none && !name) stop(`You have no context called ${want}. There is: ${mine.map(c => "@" + c).join(", ") || "none yet"}.`);
    const link = /\s*\[\[c\/[^\]]+\](?:\[[^\]]*\])?\]/g, was = block.title;
    const bare = was.replace(link, "").trim();
    block.title = none ? bare : bare + ` [[c/${name}]]`;
    if (block.title !== was) app.touch(path);
    app.clearMemo();
    return {text: `${none ? "No context" : "@" + name}: ${bare}`};
  },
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

/* The review's own answers (#508), as its cards write them. */
const projectAt = (a, ref) => { const p = findPage(a, ref); return a.app.statusDirOf(p) ? p : stop(a.app.pageRef(p) + " is not a project."); };
const startReview = ({app}) => {
  app.writeReviewTrackers(app.todayISO(), new Set());
  app.setSetting("review_started", app.todayStamp());
  app.clearMemo();
};
Object.assign(WRITE, {
  reviewed(a, [ref]) {
    const {app} = a, line = /^t[0-9a-f]{7}$/i.test(ref || "") && lineIds(a).by.get(low(ref));
    if (line) {
      if (!line.block.state) stop("That line is a note. Use clarify " + ref + " note.");
      app.actStampReviewed({...line, space: a.name});
      return {text: `Still to do: ${line.block.title}`};
    }
    const path = projectAt(a, ref), page = app.V.pages.get(path);
    app.runTemplateRules(page, "review", null);
    page.props.reviewed = app.todayStamp();
    app.touch(path);
    return {text: `Reviewed: ${app.pageRef(path)}`};
  },
  clarify(a, [id, what = ""]) {
    const {app} = a, {path, block} = findLine(a, id), w = low(what);
    const label = {note: "Leave it as a note", todo: "To do", someday: "Someday/maybe", done: "Done already"}[w];
    if (!label && w !== "wait") stop("It is a note, todo, wait, someday or done.");
    if (!app.isJournalPath(path) || !app.dayCandidate(block)) stop("Only a loose line in the Journal is clarified, and that one is not.");
    const was = block.title;
    if (label) app.CL_ANSWERS.find(x => x.label === label).run(path, block); else app.setBlockState(path, block, "WAIT");
    if (app.dayCandidate(block)) app.clDeal(path, block);
    app.touch(path);
    app.clearMemo();
    app.clStampIfDone(path);
    return {text: `${{note: "Stays a note", todo: "TODO", wait: "WAIT", someday: "Someday/Maybe", done: "DONE"}[w]}: ${was}`};
  },
  dump(a, words) {
    const text = words.join(" ").replace(/\s+/g, " ").trim();
    if (!text) stop("What is on your mind?");
    if (!a.me) stop("Whose day page? Set \"me\" in " + CONFIG + ".");
    a.app.addMindDumpLine(text);
    return {text: `Mind dump: ${text}`};
  },
  hold(a, [ref, ...day]) {
    const {app} = a, path = projectAt(a, ref), w = low(day.join(" "));
    if (!w) stop("Until which day? Or open, for no date, or none, to take it off hold.");
    const to = w === "none" ? null : w === "open" ? app.HOLD_OPEN : dateFrom(a, day.join(" "));
    if (to && to !== app.HOLD_OPEN && to <= app.todayISO()) stop("That day is not ahead: " + to);
    app.setProjectHold(path, to);
    app.V.pages.get(path).props.reviewed = app.todayStamp();
    return {text: `${app.pageRef(path)}: ${!to ? "off hold" : to === app.HOLD_OPEN ? "on hold, no date" : "on hold until " + to}`};
  },
  "review-tick"(a, [want, off]) {
    if (!a.me) stop("Whose Journal? Set \"me\" in " + CONFIG + ".");
    if (off && low(off) !== "off") stop("review-tick STEP, or review-tick STEP off.");
    const s = stepAt(a, want || stop("Which step? See review."));
    // A second review on the day one was finished: its ticks are new ones.
    const {last_review, review_started} = a.app.settingsPage().props;
    if (!off && a.app.dateIn(last_review || "") === a.app.todayISO() && !review_started) startReview(a);
    a.app.setReviewTick(s.step.key, !off);
    return {text: `Step ${s.number} ${off ? "not done" : "done"}: ${s.title}`};
  },
  "review-restart"(a) {
    if (!a.me) stop("Whose Journal? Set \"me\" in " + CONFIG + ".");
    startReview(a);
    return {text: "Weekly review started over, no step done"};
  },
  "review-done"(a) {
    const steps = stepsOf(a), done = steps.filter(s => s.done).length;
    a.app.setSetting("last_review", a.app.todayStamp());
    delete a.app.settingsPage().props.review_started;
    return {text: `Weekly review done, ${done} of ${steps.length} steps. Next: ${a.app.shiftISO(a.app.todayISO(), a.app.CFG.reviewEveryDays)}`};
  },
});

Object.assign(WRITE, {
  "check-add"(a, [name, ...words], o) {
    const {app} = a, text = words.join(" ").replace(/\s+/g, " ").trim(), list = checklistAt(a, name, o);
    if (!text) stop("Add what?");
    if (list.review && !list.step) stop("To which step of the review? Give --step NUMBER.");
    if (itemsOf(a, list).some(t => low(t) === low(text))) stop(`"${text}" is on ${list.ref} already.`);
    if (list.step) app.addReviewSub(list.step, text) || stop("That step was not found on the review's list.");
    else { app.V.pages.get(list.path).blocks.push(app.newBlock({title: text})); app.touch(list.path); }
    return {text: `Added to ${list.ref}: ${text}`};
  },
  "check-remove"(a, [name, ...words], o) {
    const {app, hidden} = a, want = low(words.join(" ").trim()), list = checklistAt(a, name, o);
    if (!want) stop("Remove what?");
    if (list.review && !list.step) stop("From which step of the review? Give --step NUMBER.");
    if (list.review) app.ensureReviewList();
    const page = app.V.pages.get(list.path), found = [];
    const look = (blocks, from = 0) => blocks.slice(from).forEach(b => { if (b.title.trim() && !hidden.line(b)) found.push({b, blocks}); if (!list.step) look(b.children || []); });
    if (list.step) {
      const step = app.flattenBlocks(page.blocks).find(b => b.title.trim() === list.step.title.trim()) || stop("That step was not found on the review's list.");
      step.children = step.children.filter(k => k.title.trim());
      look(step.children, 1);                       // the first line is the step's note
    } else look(page.blocks);
    const same = found.filter(x => low(x.b.title).trim() === want), near = same.length ? same : found.filter(x => low(x.b.title).includes(want));
    if (near.length !== 1) stop(near.length ? "Which one? " + near.map(x => x.b.title).join(", ") : `"${words.join(" ")}" is not on ${list.ref}.`);
    const {b, blocks} = near[0], under = app.flattenBlocks(b.children || []);
    if (under.some(c => hidden.line(c))) stop("A private line is under it. Remove it in the app.");
    blocks.splice(blocks.indexOf(b), 1);
    app.touch(list.path);
    return {text: `Removed from ${list.ref}: ${b.title}` + (under.length ? ` (and ${under.length} line${under.length > 1 ? "s" : ""} under it)` : "")};
  },
});

/* ---------- ask for an update ----------
   The app's own mail (askMail), with a link on each line that answers it and
   a reference that brings the answer home. */
function askLines(a, name, ids, about = "") {
  const {app, hidden} = a, want = bare(name).replace(/^p\//, "");
  if (!want) stop("Ask whom?");
  if (!a.me) stop("Who is asking? Set \"me\" in " + CONFIG + ".");
  // The name as their page has it: a first name will do when only one fits.
  const people = [...app.V.pages.keys()].filter(p => app.pageKind(p) === "person" && !hidden.page(p)).map(app.pageTitle);
  const same = people.filter(n => low(n) === low(want)), near = same.length ? same : people.filter(n => low(n).split(/\s+/).includes(low(want)));
  if (near.length > 1) stop("Which " + want + "? " + near.join(", "));
  const who = near[0] || want;
  const all = app.askLinesFor(who).filter(t => !hidden.page(t.path) && !hidden.line(t.block))
    .filter(t => low(about).split(/\s+/).filter(Boolean).every(w => low(t.title).includes(w)));
  const of = lineIds(a).of, picked = ids.length ? ids.map(id => all.find(t => of.get(t.block) === low(id)) || stop("Line " + id + " is nothing to ask " + who + " about.")) : all;
  if (!picked.length) stop("Nothing open with " + who + "'s name on it" + (about ? " about " + about : "") + ".");
  return {who, picked: [...new Set(picked)].sort((x, y) => !!x.mention - !!y.mention), ids: picked.map(t => of.get(t.block))};
}
Object.assign(WRITE, {
  ask(a, [name, ...ids], o) {
    const {app, hidden} = a, {who, picked, ids: lines} = askLines(a, name, ids, o.about);
    if (o.lang && !app.ASK_NOTE[o.lang]) stop("The email can be in: " + Object.entries(app.ASK_NOTE).map(([c, t]) => c + " (" + t.label + ")").join(", "));
    if (o.lang) app.PREF.set("askLang", o.lang);
    const address = (person, email) => {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) stop("Not an email address: " + email);
      app.setEmailOf(person, a.name, email);
    };
    if (o.from) address(a.me, o.from);
    if (o.address) address(who, o.address);
    if (!app.emailOf(a.me, a.name)) stop("Your own email address is not known, so answers have nowhere to go. Give it once: --from you@example.com");
    if (o.question) {
      if (picked.length !== 1) stop("--question is for one line. Name its id.");
      app.setBlockProp(picked[0].block, app.ASK_Q_PROP, o.question.replace(/\s+/g, " ").trim());
      app.touch(picked[0].path);
    }
    const secret = b => (b.children || []).some(c => hidden.line(c) || secret(c));
    const items = picked.map(t => app.askItem(t, {
      project: hidden.page(t.projectPath || t.path) ? "" : app.askProjectOf(t),
      ask: t.mention ? app.blockProp(t.block, app.ASK_Q_PROP) || "" : "",
      // With a private line among them, none of the notes under a task go.
      context: o["no-notes"] || secret(t.block) ? [] : app.askContextOf(t, who).filter(l => l.on),
    }));
    const note = app.askNote(who, items), m = app.askMail(who, items, a.name, note.subject, note.body);
    const mail = {name: who, to: app.emailOf(who, a.name), subject: m.subject, html: m.html, text: m.text, plain: note.body, ids: lines};
    return {mail, text: `Email to ${who} drafted, not sent: ${picked.length} line${picked.length > 1 ? "s" : ""}` +
      (mail.to ? "" : `\nNo address for ${who} yet. Give it with --address, or fill it in when you send.`) + (o.json ? "" : `\n\n${mail.subject}\n\n${mail.text}`)};
  },
  asked(a, [name, ...ids]) {
    const {app} = a;
    if (!ids.length) stop("Which lines? ask names them.");
    const {who, picked} = askLines(a, name, ids);
    for (const t of picked) { app.setBlockProp(t.block, app.ASKED_PROP, a.me + " " + app.nowStamp()); app.touch(t.path); }
    app.waitOnAsked(picked, who);
    return {text: `Asked ${who} about ${picked.length} line${picked.length > 1 ? "s" : ""}`};
  },
});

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
  const opts = {}, args = [], flags = new Set(["json", "dry-run", "note", "help", "no-notes", "list"]);
  const named = new Set(["area", "vault", "limit", "project", "context", "state", "due", "to", "outcome", "about", "question", "lang", "step", "address", "from", "under", "by", "span", "since", "until", "in"]);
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
  if (config.showPasted === true) clean = x => x;
  if (cmd === "areas") {
    const areas = Object.entries(config.areas || {}).map(([name, dir]) => ({name, folder: resolve(home(dir))}));
    return {areas, text: areas.map(x => `${x.name}  ${x.folder}`).join("\n") || "None. List them in " + CONFIG + ", or give --vault DIR."};
  }
  if (!Object.hasOwn(READ, cmd) && !Object.hasOwn(WRITE, cmd)) stop("No command " + cmd + ". See: grouptodo help");
  const folder = folderOf(config, opts);
  if (Object.hasOwn(WRITE, cmd)) return clean(withLock(folder.root, () => change(config, folder, opts, cmd, args)));
  const {text, ...data} = READ[cmd](config.showPasted === true ? openArea(config, folder) : withoutPasted(openArea(config, folder)), args, opts);
  return opts.json ? data : {text};
}

const asJson = process.argv.includes("--json");
try {
  const r = main(process.argv.slice(2));
  process.stdout.write((asJson ? JSON.stringify(r, null, 1) : r.text) + "\n");
} catch (e) {
  if (asJson) process.stdout.write(JSON.stringify({error: clean(e.message)}) + "\n");
  process.stderr.write((e instanceof Stop ? clean(e.message) : "This is a fault in grouptodo-cli, and nothing was written unless it says so above.\n" + clean(e.stack)) + "\n");
  process.exitCode = 1;
}
