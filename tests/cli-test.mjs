/* grouptodo-cli.mjs, run as a person or an agent runs it, on a vault made here
   and thrown away.

       node tests/cli-test.mjs

   run.mjs runs it as one test of the battery. No browser is needed. */
import {existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {tmpdir} from "node:os";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const PAGES = {
  "pages/1/Garden shed.md": `title:: Garden shed
status:: 1 = active
outcome:: The shed is dry

- TODO Order roofing felt [[c/computer]]
  Added:: [[2026-10-01]]
- WAIT Quote from [[p/Rolf Moe]]
- DONE Measure the roof
- A note about the roof
`,
  "pages/1/Choir trip.md": "title:: Choir trip\nstatus:: 1 = active\n\n- DONE Book the bus\n",
  "pages/1/Water plants.md": "title:: Water plants\nstatus:: 1 = active\n\n- TODO Water the ferns\n  DEADLINE:: [[2026-10-05]]\n  repeat:: weekly\n",
  "pages/2/Build a boat.md": "title:: Build a boat\nstatus:: 2 = someday\ndepends_on:: [[1/Garden shed]]\n\n- TODO Find drawings\n",
  "pages/p/Rolf Moe.md": "title:: Rolf Moe\ntype:: person\n\n- Met at [[1/Garden shed]]\n",
  "pages/c/computer.md": "title:: computer\ntype:: context\n",
  "pages/z/Lonely.md": "title:: Lonely\n\n- Nobody links here, and [[p/Nobody Known]] has no page\n",
  "pages/z/Secret mail.md": "title:: Secret mail\n\n- Swordfish about [[1/Garden shed]]\n",
  "journals/Kari Lund/2026-10-02.md": `title:: 2026-10-02

- TODO Paint the door of [[1/Garden shed][the shed]]
- TODO Swordfish for dinner [[1/Garden shed]]
  id:: vn-20261002-1
  - under the Swordfish
`,
};

export function cliTest(name) {
  const dir = mkdtempSync(join(tmpdir(), "gtd-cli-test-"));
  const vault = join(dir, "vault"), config = join(dir, "cli.json");
  const file = rel => join(vault, rel);
  const read = rel => readFileSync(file(rel), "utf-8");
  const snapshot = () => Object.fromEntries(readdirSync(vault, {recursive: true, withFileTypes: true})
    .filter(d => d.isFile()).map(d => { const p = join(d.parentPath, d.name); return [p, readFileSync(p, "utf-8")]; }));
  const run = (...args) => {
    const r = spawnSync(process.execPath, [join(ROOT, "grouptodo-cli.mjs"), ...args], {encoding: "utf-8", env: {...process.env, GTD_CLI_CONFIG: config}});
    return {code: r.status, out: r.stdout, err: r.stderr};
  };
  const good = (...args) => {
    const r = run(...args);
    if (r.code !== 0) throw new Error(args.join(" ") + " failed: " + (r.err || r.out));
    return r.out;
  };
  const json = (...args) => JSON.parse(good(...args, "--json"));
  const ok = (v, what) => { if (!v) throw new Error(what); };
  const has = (text, part, what) => ok(text.includes(part), what + ": no " + JSON.stringify(part) + " in " + JSON.stringify(text.slice(0, 600)));
  const hasNot = (text, part, what) => ok(!text.includes(part), what + ": " + JSON.stringify(part) + " is in " + JSON.stringify(text.slice(0, 600)));
  const idOf = (words, ...more) => {
    const t = json("tasks", ...more).tasks.find(t => t.title.includes(words));
    ok(t, "no task with " + words);
    return t.id;
  };
  try {
    for (const [rel, text] of Object.entries(PAGES)) { mkdirSync(dirname(file(rel)), {recursive: true}); writeFileSync(file(rel), text); }
    writeFileSync(config, JSON.stringify({areas: {Home: vault}, private: {pages: ["pages/z/Secret *"], ids: ["vn-"]}}));

    // Reading changes nothing, and what is private is in none of it.
    writeFileSync(file("pages/2/Build a boat.md"), PAGES["pages/2/Build a boat.md"].replace(/\n/g, "\r\n"));
    const before = JSON.stringify(snapshot());
    const reads = [good("areas"), good("tasks"), good("projects"), good("page", "1/Garden shed"), good("page", "2026-10-02"),
      good("search", "shed"), good("links", "[[1/Garden shed]]"), good("check"), good("search", "Swordfish"), good("tasks", "--json")];
    ok(JSON.stringify(snapshot()) === before, "a read wrote to the vault");
    hasNot(reads.join("\n"), "Swordfish for", "a private line is never shown");
    hasNot(reads.join("\n"), "under the Swordfish", "nor what is under it");
    hasNot(reads.join("\n"), "Secret mail", "a private page is never named");
    has(reads[4], "not shown", "a page says that lines were left out");
    ok(run("page", "z/Secret mail").code === 1, "a private page cannot be opened");
    has(reads[1], "Order roofing felt", "tasks lists the open steps");
    hasNot(reads[1], "Find drawings", "someday is not a next action");
    has(reads[6], "p/Rolf Moe", "links lists the pages that link here");
    has(reads[7], "p/Nobody Known", "check finds a broken link");
    has(reads[7], "z/Lonely", "check finds a page nobody links to");
    has(reads[7], "1/Choir trip", "check finds a project with no next action");
    ok(json("tasks", "--context", "computer").tasks.length === 1, "tasks by context");
    ok(json("tasks", "--state", "WAIT").tasks.length === 1, "tasks by state");
    ok(json("tasks", "--due", "overdue").tasks.map(t => t.title).join() === "Water the ferns", "tasks that are overdue");

    // --dry-run says what would change, and changes nothing.
    has(good("rename", "1/Garden shed", "Garden house", "--dry-run"), "pages/1/Garden house.md", "a dry run names the files");
    ok(JSON.stringify(snapshot()) === before, "a dry run wrote to the vault");

    // A rename takes every link with it, private lines too, labels kept.
    const renamed = good("rename", "1/Garden shed", "Garden house");
    hasNot(renamed, "Secret", "a rename does not name a private page it changed");
    ok(!existsSync(file("pages/1/Garden shed.md")) && existsSync(file("pages/1/Garden house.md")), "the file is renamed");
    has(read("pages/2/Build a boat.md"), "depends_on:: [[1/Garden house]]", "a link in a page property follows");
    has(read("journals/Kari Lund/2026-10-02.md"), "[[1/Garden house][the shed]]", "a label is kept");
    has(read("pages/z/Secret mail.md"), "[[1/Garden house]]", "a private page's link follows");
    ok(readdirSync(file(".history/pages/1/Garden shed.md")).length === 1, "the old file is in .history");
    ok(run("rename", "1/Garden house", "Choir trip").code === 1 && existsSync(file("pages/1/Garden house.md")), "a rename never merges two pages");

    ok(!/[^\r]\n/.test(read("pages/2/Build a boat.md")), "a file with Windows line endings keeps them");

    // A project's status is its folder.
    good("move", "1/Choir trip", "0");
    has(read("pages/0/Choir trip.md"), "status:: 0", "moved to completed");

    // Ticking off stamps the line as the app does, and a repeat gets its next one.
    rmSync(file("pages/GTD.md"), {force: true});        // a new folder: the app makes its settings page on this tick
    hasNot(good("done", idOf("Order roofing felt")), "It repeats", "only a repeating task says it repeats");
    has(read("pages/1/Garden house.md"), "- DONE Order roofing felt", "ticked off");
    has(read("pages/1/Garden house.md"), "done_by:: Kari Lund", "by whom");
    has(good("done", idOf("Water the ferns")), "It repeats", "and that one does");
    ok((read("pages/1/Water plants.md").match(/Water the ferns/g) || []).length === 2, "a repeating task gets its next one");
    ok(run("done", "t000000").code === 1, "an unknown task is an error");

    // Adding: to today's page, or to a page that is named.
    good("add", "Ring [[p/Rolf Moe]] about nails @computer", "--to", "1/Garden house", "--due", "2026-11-20");
    has(read("pages/1/Garden house.md"), "- TODO Ring [[p/Rolf Moe]] about nails [[c/computer]]", "added to the page");
    has(read("pages/1/Garden house.md"), "DEADLINE:: [[2026-11-20]]", "with its date");
    good("add", "The key is under the pot", "--note");
    const days = readdirSync(file("journals/Kari Lund")).filter(f => f !== "2026-10-02.md");
    ok(days.length === 1, "today's page is made");
    has(read("journals/Kari Lund/" + days[0]), "- The key is under the pot", "a note is a plain line");
    const ring = idOf("Ring");
    good("due", ring, "2026-12-01");
    has(read("pages/1/Garden house.md"), "DEADLINE:: [[2026-12-01]]", "a date is changed");
    // A context on a task that is there: one of your own, in place of the one it had.
    good("context", ring, "none");
    hasNot(read("pages/1/Garden house.md"), "nails [[c/", "a context is taken away");
    good("context", idOf("Ring"), "@Computer");
    has(read("pages/1/Garden house.md"), "- TODO Ring [[p/Rolf Moe]] about nails [[c/computer]]", "and given");
    ok(run("context", idOf("Ring"), "moon").code === 1, "never a context you do not have");
    // Pasted text under a task is kept word for word, and nothing in it is read as a line of yours.
    const pasted = "Subject: Nails\n\n- TODO buy a boat\nDEADLINE:: [[2026-12-20]]\n```\nBest, [[1/Nothing here]]";
    good("add", "Answer about nails @computer", "--under=" + pasted);
    good("under", idOf("Ring"), "--under=" + pasted);
    const kept = read("journals/Kari Lund/" + days[0]);
    has(kept, "  - Pasted text: Subject: Nails\n    ```folded\n    Subject: Nails\n\n    - TODO buy a boat\n    DEADLINE:: [[2026-12-20]]\n    \'\'\'\n    Best, [[1/Nothing here]]\n    ```", "the text is under the task");
    has(kept, "clarified_lines::", "and Clarify does not ask about it");
    ok(json("tasks").tasks.every(t => t.title !== "buy a boat"), "its TODO is not a task");
    ok(!existsSync(file("pages/1/Nothing here.md")), "its links make no page");
    // What was pasted, and any folded note, is not printed unless the settings say that only a local AI reads it (#571).
    writeFileSync(file("pages/1/Letters.md"), "title:: Letters\nstatus:: 1 = active\n\n- TODO Answer the bank\n  - Pasted text: Dear Walrus\n    ```\n    Walrus opened up\n    ```\n- My own note\n  ```folded\n  Walrus folded away\n  ```\n- After it\n");
    const letters = () => [["page", "1/Letters"], ["search", "answer"], ["review", "2"], ["tasks"], ["links", "p/Rolf Moe"]].map(c => good(...c) + JSON.stringify(json(...c))).join("\n");
    const shut = letters();
    hasNot(shut, "Walrus", "pasted text is not printed, folded or not"); hasNot(shut, "buy a boat", "on no page");
    has(shut, "Pasted text (not shown)", "but that there is one is"); has(shut, "After it", "and the lines round it are there");
    ok(!json("search", "walrus").hits.length, "a search does not tell what is in it");
    hasNot(good("under", json("search", "pasted text").hits.find(h => h.page === "1/Letters").id, "more"), "Walrus", "nor does a change");
    has(read("pages/1/Letters.md"), "Walrus opened up", "the file keeps it");
    const settings = readFileSync(config, "utf-8");
    writeFileSync(config, JSON.stringify({...JSON.parse(settings), showPasted: true}));
    ok(json("search", "walrus").hits.length === 2, "a local AI finds it");
    has(good("page", "1/Letters"), "Walrus folded away", "and reads it");
    writeFileSync(config, settings);
    rmSync(file("pages/1/Letters.md"));
    good("add", "One more thing", "--note");
    const toRolf = JSON.stringify(json("ask", "Rolf Moe", idOf("Ring"), "--from", "kari@example.org", "--dry-run").mail);
    has(toRolf, "nails", "he is asked about it");
    hasNot(toRolf, "buy a boat", "and never sent the email you pasted");
    hasNot(toRolf, "Pasted text", "nor told that there is one");
    ok(read("journals/Kari Lund/" + days[0]).includes("    - TODO buy a boat\n    DEADLINE:: [[2026-12-20]]"), "and it survives the next change");
    good("new", "1/Bird table", "--outcome", "Birds eat there");
    has(read("pages/1/Bird table.md"), "outcome:: Birds eat there", "a project is started");
    ok(run("new", "1/Bird table").code === 1, "never twice");
    good("set", "1/Bird table", "area", "[[a/Garden]]");
    has(read("pages/1/Bird table.md"), "area:: [[a/Garden]]", "a page property is set");

    // Counting: a folder of its own, with dates that do not move.
    const sums = join(dir, "sums"), put = (rel, text) => { mkdirSync(dirname(join(sums, rel)), {recursive: true}); writeFileSync(join(sums, rel), text); };
    const did = day => `  done_by:: Kari Lund ${day}T10:00:00Z\n`;
    put("pages/1/Shed.md", "title:: Shed\nstatus:: 1 = active\narea:: [[a/House]]\n\n- TODO Buy felt [[c/shop]]\n- WAIT Quote from [[p/Rolf Moe]]\n- DONE Ring [[p/Rolf Moe]] at [[o/Acme]] [[c/phone]]\n" + did("2026-10-05") +
      "- DONE Ring the council [[c/phone]]\n" + did("2026-10-20") + "- DONE Too early [[c/phone]]\n" + did("2026-09-30") + "- DONE Swordfish call [[c/phone]]\n  id:: vn-2\n" + did("2026-10-06") + "- CANCELLED Paint it\n");
    put("pages/0/Old roof.md", "title:: Old roof\nstatus:: 0 = completed\ncompleted:: [[2026-10-09]]\n\n- DONE Strip it [[c/garden]]\n" + did("2026-10-08"));
    put("pages/2/Boat.md", "title:: Boat\nstatus:: 2 = someday\n\n- TODO Find drawings\n");
    put("pages/a/House.md", "title:: House\ntype:: area\n");
    put("pages/p/Rolf Moe.md", "title:: Rolf Moe\ntype:: person\n");
    put("pages/p/Secret Sam.md", "title:: Secret Sam\ntype:: person\n");
    put("pages/o/Acme.md", "title:: Acme\ntype:: org\n");
    put("journals/Kari Lund/2026-10-07.md", "title:: 2026-10-07\n\n- Lunch with [[p/Rolf Moe]] from [[o/Acme]]\n- [[p/Rolf Moe]] called, and [[p/Rolf Moe]] again\n- Saw [[p/Secret Sam]]\n- [[p/Rolf Moe]] on Swordfish\n  id:: vn-3\n");
    put("journals/Kari Lund/2026-10-08.md", "title:: 2026-10-08\n\n- Wrote to [[p/Rolf Moe]] and [[p/New Nina]]\n- DONE Post it\n");
    put("journals/Kari Lund/2026-11-08.md", "title:: 2026-11-08\n\n- [[p/Rolf Moe]] much later\n");
    const plainConfig = readFileSync(config, "utf-8");
    writeFileSync(config, JSON.stringify({areas: {Sums: sums}, private: {pages: ["pages/p/Secret *"], ids: ["vn-"]}}));
    const october = ["--since", "2026-10-01", "--until", "2026-10-31"], by = (r, head) => Object.fromEntries((head || r.groups).map(g => [g.name, g.count]));
    const all0 = json("stats");
    ok(all0.tasks.TODO === 2 && all0.tasks.WAIT === 1 && all0.tasks.CANCELLED === 1 && all0.tasks.DONE === 5, "tasks by state, private ones left out: " + JSON.stringify(all0.tasks));
    ok(all0.nextActions.total === 2, "someday is not a next action");
    ok(all0.projects.active === 1 && all0.projects.someday === 1 && all0.projects.completed === 1, "projects by status");
    ok(all0.pages.people === 1 && all0.pages.organisations === 1 && all0.pages.areas === 1 && all0.pages["journal days"] === 3, "pages by kind: " + JSON.stringify(all0.pages));
    const done = json("stats", "done", ...october);
    ok(done.total === 4 && by(done)["@phone"] === 2 && by(done)["@garden"] === 1 && by(done)["(no context)"] === 1, "finished by context in a span: " + JSON.stringify(done));
    ok(done.projectsFinished.join() === "0/Old roof", "with the projects finished in it");
    ok(by(json("stats", "done", "--by", "area", ...october))["a/House"] === 2, "by area");
    ok(by(json("stats", "done", "--by", "person", ...october))["p/Rolf Moe"] === 1, "by person");
    ok(by(json("stats", "done", "--by", "org", ...october))["o/Acme"] === 1, "by organisation");
    const listed = good("stats", "done", "--context", "phone", "--list", ...october);
    has(listed, "Ring the council", "the tasks themselves"); hasNot(listed, "Strip it", "only that context");
    const met = json("stats", "mentions", ...october), rolf = met.groups.find(g => g.name === "p/Rolf Moe");
    ok(rolf.count === 3 && rolf.days === 2 && rolf.last === "2026-10-08", "a person counts once for each line: " + JSON.stringify(rolf));
    ok(by(met)["o/Acme"] === 1 && by(met)["p/New Nina"] === 1, "organisations, and a name with no page yet");
    hasNot(JSON.stringify([all0, met, json("stats", "mentions", "--span", "all")]), "Secret", "a private person is never named");
    ok(json("stats", "mentions", "orgs", ...october).groups.every(g => g.name.startsWith("o/")), "only organisations when asked");
    ok(json("stats", "open", "--by", "context").groups.some(g => g.name === "@shop"), "open next actions by context");
    put("pages/1/Hidden plan.md", "title:: Hidden plan\nstatus:: 1 = active\norg:: [[o/Hush]]\narea:: [[a/Hush]]\ngoal:: [[g/Hush]]\n");
    put("journals/Kari Lund/2025-03-03.md", "title:: 2025-03-03\n\n- DONE Plan it [[1/Hidden plan]]\n- [[a/House]]\n  - DONE Sweep\n  done_by:: Kari Lund 2025-03-03T10:00:00Z\n");
    put("journals/Other Guy/2025-03-03.md", "title:: 2025-03-03\n\n- DONE His own\n");
    put("pages/a/House.md", "title:: House\ntype:: area\n\n- DONE Air it\n" + did("2025-03-04"));
    writeFileSync(config, JSON.stringify({me: "Kari Lund", areas: {Sums: sums}, private: {pages: ["pages/p/Secret *", "pages/1/Hidden *"], ids: ["vn-"]}}));
    const march = ["--since", "2025-03-01", "--until", "2025-03-31"];
    for (const k of ["org", "area", "goal", "project"]) hasNot(good("stats", "done", "--by", k, ...march), "Hush", "a private project's " + k + " is never named");
    ok(by(json("stats", "done", "--by", "area", ...march))["a/House"] === 2, "an area's own page, and lines under its name, are in it");
    has(good("stats", "done", ...march), "Other Guy 1", "it says so when somebody else's are counted");
    has(run("stats", "done", "--context", "fone").err, "phone", "a context that is not there is an error with the ones there are");
    put("pages/0/No day.md", "title:: No day\nstatus:: 0 = completed\n");
    has(good("stats", "done", ...october), "1 completed project with no date", "a project with no completed date is not dropped in silence");
    for (const bad of [["stats", "cows"], ["stats", "done", "--by", "cows"], ["stats", "done", "--span", "soon"], ["stats", "done", "--since", "2026-13-01"]]) ok(run(...bad).code === 1, "an error, not a wrong number: " + bad.join(" "));
    writeFileSync(config, plainConfig);

    // Lines inside lines, in one go: the tasks read as add reads them, the rest as it is written.
    good("new", "1/Lay a path");
    const plan = "- Phase one:\n  - TODO Order gravel @computer tomorrow\n    - ask for the fine sort\n  - WAIT Quote from [[p/Rolf Moe]]\n  - DONE Measure it\n- Phase two:\n    - TODO Dig @computer\n      mind the cable\n";
    const planned = json("outline", plan, "--to", "1/Lay a path");
    const laid = read("pages/1/Lay a path.md");
    has(laid, "- Phase one:\n  - TODO Order gravel [[c/computer]]\n", "a task under a heading, its context read");
    has(laid, "DEADLINE:: [[" + new Date(Date.now() + 86400e3).toLocaleDateString("sv-SE") + "]]", "and its date"); hasNot(laid, "tomorrow", "in its words no more");
    has(laid, "\n    - ask for the fine sort\n", "a note under the task"); has(laid, "\n  - WAIT Quote from [[p/Rolf Moe]]\n", "a waiting for");
    has(laid, "\n  - DONE Measure it\n", "a finished one"); ok(/DONE Measure it\n(    .*\n)*?    done_by:: Kari Lund/.test(laid), "stamped as a tick is");
    has(laid, "- Phase two:\n  - TODO Dig [[c/computer]]\n", "four spaces are one step in"); has(laid, "mind the cable", "a line with no dash belongs to the one above");
    const dig = planned.lines.find(l => l.line.includes("Dig"));
    ok(planned.lines.length === 7 && dig && dig.id === idOf("Dig"), "the answer has the id of each line: " + JSON.stringify(planned.lines));
    good("outline", "- TODO Mark the edge @computer\\n  - with string", "--in", dig.id);
    has(read("pages/1/Lay a path.md"), "\n    - TODO Mark the edge [[c/computer]]\n", "under a line that is there, also when line breaks come as \\n");
    has(read("pages/1/Lay a path.md"), "\n      - with string\n", "and deeper");
    good("add", "Take a photo", "--note", "--in", dig.id);
    has(read("pages/1/Lay a path.md"), "\n    - Take a photo\n", "add puts one line under another");
    ok(run("outline", "  \n ").code === 1 && run("outline", "- x", "--in", "t000000").code === 1 && run("outline", "- x", "--in", dig.id, "--to", "1/Lay a path").code === 1, "nothing to add, no such line, or two places: an error");
    good("outline", "- Site visit\n  - The ground is wet");
    ok(!json("review", String(json("review").steps.find(s => s.title.includes("Clarify")).number), "--limit", "50").step.groups.flatMap(g => g.rows).some(r => r.line.includes("ground is wet")), "Clarify does not ask about a line under a line");
    // What an assistant writes is kept, or refused in words: never lost, never half read.
    good("outline", "- Visit:\n  - Note:: ground is wet\n  - Note:: Ola came late\n  - DONE Poured concrete friday\n  - [ ] Buy sand @computer\n  - [x] Sweep up\n  - TODO: Rake it @computer\n  TODO Water it @computer", "--to", "1/Lay a path");
    const visit = read("pages/1/Lay a path.md");
    has(visit, "  - Note:: ground is wet\n", "two lines that look like properties"); has(visit, "  - Note:: Ola came late\n", "are both kept");
    has(visit, "- DONE Poured concrete friday\n", "the day in a finished line is when it was, not a deadline");
    for (const t of ["TODO Buy sand", "DONE Sweep up", "TODO Rake it", "TODO Water it"]) has(visit, "  - " + t, "a task however it is written");
    for (const bad of ["- Log:\n  ```\n  - TODO Fake\n  ```", "- Dig\n  DEADLINE:: [[2026-12-20]]", "- Dig\n  - TODO"]) ok(run("outline", bad, "--to", "1/Lay a path").code === 1, "refused: " + bad);
    ok(read("pages/1/Lay a path.md") === visit, "and nothing of it written");
    good("delete", "1/Lay a path");

    // Deleted is not gone.
    const was = read("pages/1/Bird table.md");
    good("delete", "1/Bird table");
    ok(!existsSync(file("pages/1/Bird table.md")), "deleted");
    good("restore", "1/Bird table");
    ok(read("pages/1/Bird table.md") === was, "restored as it was");

    // The Weekly review, from the first step to the last, one command at a time.
    const day = iso => new Date(Date.now() - iso * 86400e3).toLocaleDateString("sv-SE");
    const past = "journals/Kari Lund/" + day(3) + ".md";
    writeFileSync(file(past), `title:: ${day(3)}\n\n- Fix the gate hinge\n- The gate is painted green\n- Learn to sail one day\n- Swordfish loose\n  id:: vn-1\n`);
    const at = words => json("review").steps.find(s => s.title.includes(words)).number;
    const rows = n => json("review", String(n), "--limit", "50").step.groups.flatMap(g => g.rows);
    const quiet = JSON.stringify(snapshot());
    const all = json("review").steps.map(s => good("review", String(s.number), "--limit", "50")).join("\n");
    ok(JSON.stringify(snapshot()) === quiet, "looking at the review wrote to the vault");
    hasNot(all, "Swordfish", "the review never shows a private line");
    ok(json("review").step.number === 1, "it starts at the first step");
    const line = w => rows(at("Clarify")).find(r => r.line.includes(w));
    good("clarify", line("hinge").id, "todo");
    good("clarify", line("sail").id, "someday");
    good("clarify", line("painted").id, "note");
    has(read(past), "- TODO Fix the gate hinge", "a Journal line becomes a to do");
    has(read(past), "- The gate is painted green", "a note stays");
    ok(existsSync(file("pages/2/Learn to sail one day.md")), "someday makes a project there");
    ok(!rows(at("Clarify")).length, "an answered line is not asked about again");
    good("dump", "Buy a lamp");
    ok(line("Buy a lamp"), "Clarify asks about today's mind dump in the same review");
    const projects = () => rows(at("Review projects")).map(r => r.ref);
    ok(projects().includes("1/Garden house"), "an active project is asked about");
    good("reviewed", "1/Garden house");
    ok(!projects().includes("1/Garden house"), "and not twice in a week");
    has(read("pages/1/Garden house.md"), "reviewed:: [[" + day(0) + "]]", "stamped as the app does");
    good("hold", "1/Garden house", "open");
    has(read("pages/1/Garden house.md"), "hold:: open", "on hold with no date");
    good("hold", "1/Garden house", "none");
    hasNot(read("pages/1/Garden house.md"), "hold::", "off hold");
    const gate = rows(at("next actions")).find(r => r.title.includes("hinge"));
    good("reviewed", gate.id);
    ok(!rows(at("next actions")).some(r => r.id === gate.id), "a next action looked at is not asked again");
    good("review-tick", "1");
    ok(json("review").step.number === 2 && json("review").doneSteps === 1, "a tick moves the review on, and is kept in the Journal");
    good("review-tick", "1", "off");
    ok(json("review").step.number === 1, "and can be taken back");
    // Starting over clears every tick, on a fresh day; the old day keeps its own.
    good("review-tick", "1"); good("review-tick", "3");
    const today = "journals/Kari Lund/" + day(0) + ".md", early = "journals/Kari Lund/" + day(9) + ".md";
    const trackers = read(today).slice(read(today).indexOf("- Weekly review"));
    writeFileSync(file(early), "title:: " + day(9) + "\n\n" + trackers);
    writeFileSync(file(today), read(today).replace(trackers, ""));
    ok(json("review").started === day(9) && json("review").doneSteps === 2, "it says which day the ticks are from");
    has(good("review"), "Begun 9 days ago", "and that they are old");
    good("review-restart");
    ok(json("review").doneSteps === 0 && json("review").step.number === 1, "starting over clears every step");
    has(read(early), "_c:: x", "the earlier review's ticks stay on their day");
    good("review-tick", "1");
    ok(json("review").step.number === 2, "and the next step is the second, not where the old one stopped");
    good("review-done");
    ok(json("review").doneSteps === 0 && json("review").last === day(0), "a finished review starts over");
    good("review-tick", "1"); good("review-tick", "2");
    ok(json("review").doneSteps === 2 && json("review").step.number === 3, "a second review on the day one was finished keeps its ticks");
    good("review-restart"); good("review-tick", "1");
    ok(json("review").step.number === 2, "also when that one is started over");
    good("review-done");
    ok(json("review").doneSteps === 0, "and it ends as any other");
    mkdirSync(file("pages/8"), {recursive: true});
    writeFileSync(file("pages/8/Boat check.md"), "title:: Boat check\ntype:: checklist\ncadence:: weekly\n\n- Bilge\n");
    writeFileSync(file("pages/8/Packing.md"), "title:: Packing\ntype:: checklist\n\n- Socks\n");
    ok(rows(at("checklists")).map(r => r.title).join() === "Boat check", "the checklists step names those that come round");
    // Checklists: your own, and the items a review step is done in.
    good("check-add", "Boat check", "Life jackets");
    has(read("pages/8/Boat check.md"), "- Life jackets", "an item is added");
    good("check-remove", "boat check", "bilge");
    hasNot(read("pages/8/Boat check.md"), "Bilge", "and one removed");
    has(read("pages/8/Boat check.md"), "cadence:: weekly", "the rest stays as it was");
    ok(run("check-remove", "Boat check", "Anchor").code === 1, "no such item is an error");
    ok(json("checklists").checklists.some(c => c.ref === "8/Boat check"), "the checklists are listed");
    const subs = () => json("review", "1").step.subs.join("|");
    const total = json("review").total;
    good("review-tick", "2");
    good("check-add", "Weekly review", "Post box", "--step", "1");
    good("check-remove", "Weekly review", "wallet", "--step", "1");
    ok(subs() === "Inbox tray|Notebook or paper journal|Bag|Desk and car|Post box", "a review step's own items: " + subs());
    ok(json("review").steps[1].done && json("review").total >= total, "the steps and their ticks stay");
    ok(json("checklist", "Weekly review", "--step", "1").items.length === 5, "and can be listed");
    ok(run("check-add", "Weekly review", "Post box").code === 1, "an item of the review needs its step");
    good("review-tick", "2", "off");
    rmSync(file("pages/8/Weekly review.md"));
    ok(run("review", "99").code === 1, "no such step is an error");
    // The old five-line list every vault began with is read as the built-in one, here as in the app.
    const steps = json("review").total;
    mkdirSync(file("pages/8"), {recursive: true});
    writeFileSync(file("pages/8/Weekly review.md"), "title:: Weekly review\ncadence:: weekly\n\n- Empty the inbox\n- Review every project for a next action\n- Chase anything waiting on someone else\n- Scan the calendar two weeks out\n- Reread someday/maybe\n");
    ok(json("review").total === steps && steps > 5, "the old starter list stands in for the review");
    has(good("about", "weekly review"), "get clear, get current, get creative", "the app's own help answers how it works");

    // Ask for an update: the app's own mail, drafted. Nothing counts as asked until it is sent.
    writeFileSync(file("pages/1/Roof.md"), "title:: Roof\nstatus:: 1 = active\n\n- WAIT Book the roofer with [[p/Rolf Moe]]\n  - He has the number\n  - Swordfish under it\n    id:: vn-9\n- TODO Ask [[p/Rolf Moe]] which felt to buy\n");
    ok(run("ask", "Rolf Moe").code === 1, "without my address there is nowhere for the answers to go");
    good("ask", "Rolf Moe", "--from", "kari@example.com", "--address", "rolf@example.com");
    has(read("pages/p/Rolf Moe.md"), "email:: rolf@example.com", "the address is kept on their page");
    const {mail} = json("ask", "Rolf Moe");
    ok(mail.to === "rolf@example.com" && mail.ids.length >= 2, "to them, about every line");
    has(mail.text, "Book the roofer", "what they owe"); has(mail.text, "Which felt to buy?", "and what to ask, as a question");
    has(mail.html, "mailto:kari@example.com", "each line has a link that answers it");
    hasNot(mail.text + mail.html + mail.plain, "Swordfish", "a private line never goes in a mail");
    hasNot(read("pages/1/Roof.md"), "asked::", "a draft is not asked");
    const felt = idOf("which felt");
    const one = json("ask", "Rolf Moe", felt, "--question", "Which felt holds in snow?").mail;
    ok(one.ids.length === 1, "only the line that was named");
    has(one.text, "Which felt holds in snow?", "in the words given");
    has(json("ask", "Rolf Moe", "--lang", "no").mail.text, "Hei Rolf", "in their language");
    ok(json("ask", "rolf", "--about", "FELT buy").mail.ids.join() === felt, "or the lines with the words given, by first name");
    hasNot(json("ask", "Rolf Moe", "--no-notes").mail.text, "He has the number", "the notes can stay home");
    good("asked", "Rolf Moe", felt);
    has(read("pages/1/Roof.md"), "- WAIT Ask [[p/Rolf Moe]] which felt", "once sent, the question waits on them");
    has(read("pages/1/Roof.md"), "asked::", "and says when it was asked");
    ok(run("ask", "Nobody Known").code === 1, "nothing to ask somebody with no lines");

    // Nothing outside the vault, whatever the name.
    ok(run("new", "../../escaped").code === 1 || !existsSync(join(dir, "escaped.md")), "a name cannot leave the vault");
    ok(!readdirSync(dir).some(n => n.includes("escaped")), "nothing was written beside the vault");
    ok(!Object.keys(snapshot()).some(p => p.endsWith(".tmp")), "no half-written file is left");
    return {name, ok: true};
  } catch (e) {
    return {name, ok: false, error: String(e.message || e)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r = cliTest("the command line");
  console.log(r.ok ? "ok" : "FAIL " + r.error);
  process.exit(r.ok ? 0 : 1);
}
