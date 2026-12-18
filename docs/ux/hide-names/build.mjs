// node docs/ux/hide-names/build.mjs: preview.html = docs/demo.html with layer.js, and the dialogs as they were at BEFORE.
import {execFileSync} from "node:child_process";
import {readFileSync, writeFileSync} from "node:fs";
const BEFORE = "d61410e7", d = import.meta.dirname, root = d + "/../../..";
const was = f => execFileSync("git", ["-C", root, "show", BEFORE + ":src/js/" + f + ".js"], {encoding: "utf8"});
const old = ["145-horizons-view/vars-ASK_HIDE_PATH", "145-horizons-view/askHide", "145-horizons-view/askUnhide", "145-horizons-view/askAiApply", "145-horizons-view/askHideSuggest",
  "145-horizons-view/openAskAI", "90-view-state/planPromptFor", "90-view-state/planSourceOfLines", "90-view-state/openPlanWithAI", "91-present/openSlidesWithAI"].map(was).join("\n");
const demo = readFileSync(d + "/../../demo.html", "utf8"), at = demo.lastIndexOf("</body>");
const layer = "const OLD = (() => {" + old + "\nreturn {openAskAI, openPlanWithAI, openSlidesWithAI, planSourceOfLines}; })();\n" + readFileSync(d + "/layer.js", "utf8");
const boot = `<script>(function w(){ if (typeof INIT_DONE === "undefined" || !INIT_DONE || !V.loaded) return setTimeout(w, 100); setTimeout(() => { ${layer} }, 400); })();</script>`;
writeFileSync(d + "/preview.html", demo.slice(0, at) + boot + demo.slice(at));
