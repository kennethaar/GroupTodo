/* Your toolkit (#497): what the app can do, as a ladder you climb when you
   want to. Lists is always on. Each level after it turns on and off on its
   own, so mixed needs fit: Lists and Present, with no GTD. Book is an add-on
   beside the ladder. topic: the help each Tour opens. */
const KIT_LEVELS = [
  {id: "lists", name: "Lists", what: "Today, Next and your lists. Always on.", topic: "journal"},
  {id: "organise", name: "Organise", what: "GTD: waiting for, projects, people, the weekly review.", topic: "gtd"},
  {id: "outline", name: "Outline", what: "Line tools: indent, fold, states, links.", topic: "linemenu"},
  {id: "present", name: "Present", what: "Any page as slides.", topic: "present"},
];
const KIT_ADDONS = [
  {id: "book", name: "Book", what: "Write a book: chapters, plot and cast.", topic: "book"},
];
/* The GTD places Organise brings to the sidebar. */
const KIT_ORGANISE_NAV = ["waiting", "projects", "review", "people", "orgs", "horizons", "pages", "routines"];
