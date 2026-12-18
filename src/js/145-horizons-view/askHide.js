/* text with its names swapped for tokens: {text, map, used, linked, bare}. map
   goes from each token to its words, used is the tokens in this text. A whole
   name and a [[p/ ]] tag are both #person1, and linked says which were tags, so
   they come back as one. A short form has a letter, "Lars" as #person1b, so the
   AI knows who it is and "Lars" does not come back as "Lars Haugen" (#345).
   bare: words of your own that look like a token without its #. recipient is
   the first person in a new map; map: the names that have a token already, new
   ones are added to it. */
function askHide(text, recipient = "", map = new Map()) {
  text = String(text || "");
  const tokenOf = new Map(), top = {}, letters = {}, used = new Set(), linked = new Set();
  const bare = new Set([...text.matchAll(new RegExp("(?<![\\p{L}\\p{N}#])(?:" + ASK_HIDE_KINDS + ")\\d{1,4}(?![\\p{L}\\p{N}])", "giu"))].map(m => m[0].toLowerCase()));
  const learn = (t, words) => {
    const [, kind, n, letter] = /^#([a-z]+)(\d+)([b-r]?)$/.exec(t), whole = "#" + kind + n;
    top[kind] = Math.max(top[kind] || 0, +n);
    if (letter) letters[whole] = Math.max(letters[whole] || 97, letter.charCodeAt(0));
    tokenOf.set((letter ? whole : kind) + "\u0000" + words, t);
  };
  for (const [t, words] of map) learn(t, words);
  const add = (t, words) => { map.set(t, words); learn(t, words); return t; };
  const token = (kind, words, real = words) => {
    const whole = tokenOf.get(kind + "\u0000" + real) || add("#" + kind + ((top[kind] || 0) + 1), real);
    if (words === real) return whole;
    const next = (letters[whole] || 97) + 1;
    return tokenOf.get(whole + "\u0000" + words) || (next <= 114 ? add(whole + String.fromCharCode(next), words) : whole);
  };
  if (trim(recipient)) token("person", trim(recipient));
  /* Each hit leaves a mark no name can match, and the tokens go in last: a
     person called Per is not found inside one. */
  const marks = [], mark = t => "\uE000" + (marks.push(t) - 1) + "\uE001";
  const found = askHideFound(text);
  let out = text;
  for (const [kind, re, is] of ASK_HIDE_SHAPES) out = out.replace(re, m => is && !is(m) ? m : mark(token(kind, m)));
  for (const {re, kind, real} of askHideTerms(recipient, found)) out = out.replace(re, m => mark(token(kind, m, real)));
  // A tag is its token alone; one with words of its own keeps its shape.
  out = out.replace(/\[\[[po]\/\uE000(\d+)\uE001\]\]/g, (m, i) => {
    if (!/^#(?:person|org)\d+$/.test(marks[i])) return m;
    linked.add(marks[i]);
    return "\uE000" + i + "\uE001";
  });
  return {text: out.replace(/\uE000(\d+)\uE001/g, (_, i) => { used.add(marks[i]); return marks[i]; }), map, used, linked, bare};
}
