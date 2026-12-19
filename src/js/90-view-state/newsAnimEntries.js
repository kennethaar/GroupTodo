/* The animations kept, newest first, as entries newsStage can play: each named
   by what it shows. They stay after their version has left HELP_NEWS. */
const newsAnimEntries = (keys = Object.keys(NEWS_ANIM)) => keys.map(key => {
  const [version, issue] = key.split("#");
  return {version, items: [{issue, lead: (newsSteps(NEWS_ANIM[key]).find(s => s[0] === "cap") || [])[2] || "What's new"}]};
});
