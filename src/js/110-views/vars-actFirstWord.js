/* The first word, when it could be a verb the lexicon has not heard yet: two
   letters and up, for verbs such as Norwegian "be" (ask), "se" and "gå". */
const actFirstWord = r => { const m = /^\s*([\p{L}\p{M}\-]{2,})/u.exec(plainTitle(r.block.title)); return m ? m[1].toLowerCase() : null; };
/* Words that start a line but are never what you do: Review actions asks
   "Is it what you do?" only about a first word that is none of these (#556). */
const ACT_NOT_VERBS = new Set(("the and for with from about into onto our your their this that these those all any some " +
  "new old next last more not but his her its one two three per via " +
  "den det dei til med fra som han hun vår vårt mitt min din ditt alle ikke før etter over under mot ein eit " +
  "an as at by he if in is it me my no of on or so to up us we " +
  "av da de du ei en er et og om på så vi").split(" "));
// The line's first word, when it may be the verb: asked about first in Simple (#556).
const actOwnVerb = r => { const w = actFirstWord(r); return w && !ACT_NOT_VERBS.has(w) ? w : null; };
