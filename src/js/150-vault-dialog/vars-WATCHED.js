const WATCH_MS = 3000;
const WATCHED = new WeakMap();           // a served folder -> when it was last asked, and what is left to read
let WATCHING = false;
