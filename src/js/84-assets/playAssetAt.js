/* One player for the whole app, at the bottom, like a video's: a second time
   in the same recording jumps there, another recording takes its place. The
   time being played is marked, so you see where you are; Close puts it away. */
async function playAssetAt(path, t, link) {
  let bar = document.querySelector(".audiobar");
  if (!bar) {
    const audio = el("audio", {controls: true, preload: "auto"});
    const close = el("button", {type: "button", class: "audiobar-close", "aria-label": "Close player", title: "Close",
      onclick: () => stopAssetAudio()}, "✕");
    bar = el("div", {class: "audiobar", role: "region", "aria-label": "Recording"}, audio, close);
    document.body.appendChild(bar);
  }
  const audio = bar.querySelector("audio");
  bar.hidden = false;
  if (bar.dataset.asset !== path) {
    const url = await assetURL(path);
    if (!url) { notify("Recording is missing: " + path, "warn"); return; }
    bar.dataset.asset = path;
    audio.src = url;
    if (audio.readyState < 1) await new Promise(r => audio.addEventListener("loadedmetadata", r, {once: true}));
  }
  audio.currentTime = t;
  document.querySelectorAll("a.asset-time.playing").forEach(a => a.classList.remove("playing"));
  AUDIO_NOW.path = path; AUDIO_NOW.t = t;
  document.querySelectorAll("a.asset-time[data-asset]").forEach(a => {
    if (a.dataset.asset === path && +a.dataset.t === t) a.classList.add("playing");
  });
  audio.play().catch(() => {});
}
function stopAssetAudio() {
  const bar = document.querySelector(".audiobar");
  if (!bar) return;
  const audio = bar.querySelector("audio");
  audio.pause();
  bar.hidden = true;
  AUDIO_NOW.path = ""; AUDIO_NOW.t = -1;
  document.querySelectorAll("a.asset-time.playing").forEach(a => a.classList.remove("playing"));
}
