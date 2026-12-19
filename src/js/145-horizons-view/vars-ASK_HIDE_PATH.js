/* ---------- Hide names (#345) ----------
   Copy for AI sends your notes and the project page to an AI outside.
   The names in them need not go: people, organisations, email addresses,
   phone numbers, web links and street addresses become #person1, #org1,
   #email1, #phone1, #link1 and #address1 in the prompt, and the answer gets
   them back before anything is saved. It is pseudonymising, not anonymising:
   what the work is about still goes along. The key between a token and its
   name stays on this device (AI_HIDE_KEYS), never in the vault.

   People and organisations the app knows from their pages. Anything else
   worth hiding, a product or a customer without a page, goes in 8/Hidden
   names.md, one name a line. */
const ASK_HIDE_PATH = join(DIRS.lists, "Hidden names.md");
const ASK_HIDE_NOTE = "Names are hidden: #person1 is a person, #org1 an organisation, #name1 another name, #email1 an email address, " +
  "#phone1 a phone number, #link1 a web link and #address1 a street address. A letter marks another way to write the same one: " +
  "#person1b is #person1. Keep them exactly as they are, with the # and the number.\n\n";
const ASK_HIDE_KINDS = "person|org|name|email|phone|link|address";
// A token as it stands in a text, its genitive outside it: "#person1s boat".
const askTokenRe = () => new RegExp("# ?(" + ASK_HIDE_KINDS + ") ?(\\d{1,4})([b-r]?)(?=s?(?![\\p{L}\\p{N}]))", "giu");
/* What is known by its shape, in this order: [token, what it looks like, is it
   really]. A word of your own that reads like a token is hidden itself; a web address goes before the email address in it. Taking a number
   too many costs nothing, since it comes back; a date, a year and a sum with
   points are left, because the AI needs them. An address that does not look
   like one is yours to take out by hand. */
const ASK_GAP = "[ \\u00a0\\u202f]";
const ASK_STREET = "gata|gaten|gate|veien|vegen|vei|veg|plassen|plass|allé|alle|torget|torg|stien|bakken|straße|strasse|str\\.?|weg|allee|platz|damm|gasse|ufer";
const ASK_HOUSE = "\\d{1,4}(?: ?[a-zA-Z](?![\\p{L}\\p{N}]))?(?: ?[-–/] ?\\d{1,4}[a-zA-Z]?)?(?![\\p{L}\\p{N}])";
const ASK_TOWN = "(?:(?:,\\s*|\\s+)(?:[A-Z]{1,2}-)?\\d{4,5} \\p{Lu}[\\p{L}-]+)?";
const ASK_NO_PLACE = "(?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|\\p{L}+tag|Mittwoch|Sonnabend)(?!\\p{L})";
const askPhoneLike = m => {
  const digits = m.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 && (/^\+/.test(m) ||
    !/\d{4}-\d{2}-\d{2}|(?:^|\D)\d{1,2}([./-])\d{1,2}\1\d{2,4}(?!\d)/.test(m) && !/^(?:19|20)\d{2}(?:\D|\d{4}$)/.test(m) && !/^\d{1,3}(?:\.\d{3})+$/.test(m));
};
const ASK_HIDE_SHAPES = [
  ["name", askTokenRe()],
  ["link", /\b(?:[a-z][a-z0-9+.-]*:\/\/|www\.)[^\s<>"\]]*[^\s<>"\].,;:!?)']/gi],
  ["email", /[\p{L}\p{N}_.+-]+@[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)+/gu],
  ["link", /(?<![\p{L}\p{N}@._\/-])(?:[\p{L}\p{N}-]+\.)+(?:com|org|net|eu|info|biz|edu|gov|io|ai|co|no|de|se|dk|fi|at|ch|nl|be|fr|es|it|pl|cz|uk|us|app|dev|cloud|shop|online)(?![\p{L}\p{N}-])(?::\d+)?(?:[/?#][^\s<>"\]]*[^\s<>"\].,;:!?)'])?/giu],
  ["link", /(?<![\d.+])\d{1,3}(?:\.\d{1,3}){3}(?!\d|\.\d)(?::\d+)?/g],
  ["address", new RegExp("(?<![\\p{L}\\p{N}])(?:(?:Nedre|Øvre|Store|Lille|Gamle|Alte|Neue) )?(?:(?:\\p{Lu}[\\p{L}-]+(?:" + ASK_STREET + ")|\\p{Ll}{2,}(?:gata|gaten|veien|vegen|straße|strasse))|" +
    "(?:\\p{Lu}[\\p{L}.-]+[ -]){1,3}(?:" + ASK_STREET + "|Straße|Strasse|Str\\.?|Weg|Allee|Platz|Damm|Gasse|Ufer)) " + ASK_HOUSE + ASK_TOWN, "gu")],
  ["address", new RegExp("(?<![\\p{L}\\p{N}])(?:Am|Im|Zum|Zur|An der|An den|Auf der|Auf dem|In der|Unter den|Unter der) (?!" + ASK_NO_PLACE + ")\\p{Lu}[\\p{L}-]+ " + ASK_HOUSE + ASK_TOWN, "gu")],
  ["address", new RegExp("(?<![\\p{L}\\p{N}])(?:Postboks|Postfach|P\\.?O\\.? Box) \\d[\\d ]*\\d" + ASK_TOWN, "giu")],
  ["address", /(?<![\p{L}\p{N}])\d{1,5}[a-zA-Z]? (?:\p{Lu}[\p{L}'-]+ ){1,3}(?:Street|Road|Avenue|Lane|Drive|Square|Boulevard|St\.|Rd\.|Ave\.)(?![\p{L}\p{N}])/gu],
  ["address", /(?<![\p{L}\p{N}.,-])(?:(?:D|N|DK|SE|NO|DE|CH|AT)-\d{4,5}|\d{5}) (?!(?:Euro|EUR|Kroner|Kronen|NOK|SEK|DKK|USD|GBP|CHF|Dollars?|Stück|Stk|Personen|Mitarbeiter|Liter|Kilo)(?!\p{L}))\p{Lu}[\p{L}-]+/gu],
  ["phone", new RegExp("(?<![\\p{L}\\p{N}.,:/-])(?:\\+|\\((?=\\d))?\\d(?:(?:" + ASK_GAP + "|[./()-]){0,3}\\d){6,14}(?![\\p{L}\\p{N}]|[.,:]\\d)", "gu"), askPhoneLike],
];
// Part of a name, but no name by themselves: "The" in "The Shop" starts half the sentences there are.
const ASK_HIDE_SMALL = new Set(["the", "this", "that", "and", "for", "from", "with", "of", "den", "det", "der", "die", "das", "dem", "des", "ein", "eine", "und", "og"]);
// Words the prompt itself is made of, never offered as names to hide.
const ASK_HIDE_PLAIN = new Set(["TODO", "WAIT", "DONE", "DOING", "NEXT", "NOW", "LATER", "HOLD", "CANCELLED", "SOMEDAY",
  "PROJECT", "PAGES", "ITEMS", "Project", "Task", "On", "My", "Question", "Summary", "Why", "Same", "Names", "Keep", "I",
  "English", "Norwegian", "Swedish", "Danish", "German"]);
