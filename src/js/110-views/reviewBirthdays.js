/* The birthdays in the four weeks Look ahead looks at, on its step (#508):
   a card, a call, a present to plan. In Quick, each week's own on its card.
   Nothing to say when there are none. */
function reviewBirthdays(week) {
  const soon = upcomingBirthdays(28).filter(x => !week || weekOf(x.iso) === week);
  if (!soon.length) return null;
  return el("div", {class: "card rbdays"}, ...soon.map(x => el("div", {class: "dash-item rbday"},
    el("span", {"aria-hidden": "true"}, svgIcon(ICON_CAKE)),
    el("span", {style: "flex:1;min-width:0"}, el("span", {translate: "no"}, x.name), el("small", {class: "plain"}, " · " + birthdayWhen(x))),
    el("button", {class: "fix", type: "button", onclick: () => openPageIn(x.space, x.path)}, "open"))));
}
