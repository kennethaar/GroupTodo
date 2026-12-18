/* Microsoft To Do list emails (#576): the languages whose month and weekday
   names a due date is read in. The email writes the date in the sender's own
   To Do language, so the names come from the browser, never from a list here. */
const TODO_LOCALES = ["en", "nb", "nn", "sv", "da", "is", "fi", "de", "nl", "fr", "es", "pt", "it", "ca",
  "pl", "cs", "sk", "hu", "ro", "hr", "sl", "sr", "bg", "el", "tr", "ru", "uk", "et", "lv", "lt"];
let TODO_NAMES = null;
