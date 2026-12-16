/* The starfield after "Mark the review done" (#223): a guided look up from
   the week's projects to the higher horizons (#508). The cards are your areas
   of focus, goals, vision and purpose; where none is written yet, questions
   that help write them. review.celebrate is on, quiet (no sound) or off.
   last_review is saved before this runs; the celebration is only visual.
   leaves: Weekly review leaves the sidebar (#450). */
function celebrateReview(leaves) {
  const mode = PREF.get("review.celebrate", "on");
  if (mode === "off" || typeof window.starfieldPlay !== "function") return false;
  const asks = ["What would good look like here in a year?", "Is this getting the time it deserves?",
    "What standard do you want to keep here?"];
  const goals = goalList();
  // A written horizon line as words only: [[links]] by their names, no marks.
  const plainText = t => t.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, (_, n) => baseName(n)).replace(/[*_`#]+/g, "").trim();
  const cards = [
    ...areaList().map((a, i) => {
      const name = baseName(a), goal = goals.find(g => areaOfGoal(g) === name);
      return ["Area of focus", name, goal ? "Goal: " + pageTitle(goal) : asks[i % asks.length]];
    }),
    ...goals.map(g => ["Goal", pageTitle(g), areaOfGoal(g) ? "In " + areaOfGoal(g) : "What would reaching it change?"]),
    ...getHorizon("vision").map(t => ["Vision", plainText(t), "Where you are heading"]),
    ...getHorizon("purpose").map(t => ["Purpose", plainText(t), "Why you do any of it"]),
  ];
  // Nothing written yet: the questions the horizons ask, so there is still something to look at.
  if (cards.length < 4) cards.push(
    ["Area of focus", "What do you keep up in work and life?", "Health, home, money, people, your craft"],
    ["Goal", "Where do you want to be in a year or two?", "One or two you would be glad of"],
    ["Vision", "What does a good life look like in five years?", "Describe it as if it were done"],
    ["Purpose", "Why do you do any of it?", "A line or two is enough"]);
  const nextOn = shiftISO(todayISO(), CFG.reviewEveryDays);
  const rest = "Next review " + humanDate(nextOn) + "." +
    (leaves ? " Weekly review leaves the sidebar until then. It is always under Projects." : "");
  window.starfieldPlay(cards, {
    title: "Congratulations. Your weekly review is done.",
    sub: "Now lean back and let me guide you through your higher horizons. " + rest,
    rest,   // the reduced-motion card has no horizons to guide through
    sound: mode === "on",
    onEnd: () => render(),
  });
  return true;
}
