/* A recording in assets/ plays where you click it, like a time in a video's
   description (#567): [▶ 0:06](assets/voice/x.ogg#t=6) starts at 0:06. */
const ASSET_AUDIO_RE = /\.(ogg|oga|opus|m4a|mp3|wav|webm|aac|flac)$/i;
const audioClock = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const AUDIO_NOW = {path: "", t: -1};   // what the player plays, so a redraw keeps its time marked
