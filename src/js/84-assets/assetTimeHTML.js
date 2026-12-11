/* A recording reads as a play link, not a paperclip that downloads it. The
   time after #t= is where it starts; without one it starts at the top. The
   arguments arrive escaped, as renderInline has them. */
function assetTimeHTML(path, frag, label) {
  const m = /(?:^|&)t=(\d+(?:\.\d+)?)/.exec(frag || "");
  const t = m ? +m[1] : 0;
  const text = /^▶/.test(label) ? label : "▶ " + label;
  const on = AUDIO_NOW.path === path && AUDIO_NOW.t === t ? " playing" : "";
  return `<a class="asset-time${on}" data-asset="${path}" data-t="${t}" href="#" contenteditable="false" title="Play from ${audioClock(t)}">${text}</a>`;
}
