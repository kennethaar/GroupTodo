/* #576 Lists from Microsoft To Do: what a list can become, and the words of
   a To Do title. #tags are inline in To Do titles; a ticked one becomes an
   @context where it stands, an unticked one stays as a plain word (a "#"
   reads as a project link here). To Do's own lists are never offered as a
   context: "Tasks" is everyone's default list. */
const TODO_BECOMES = [["each", "Each task a project"], ["one", "One project"], ["tasks", "Tasks to do"], ["someday", "Someday/Maybe"]];
const TODO_TAG = /(^|\s)#([\p{L}\p{N}_-]+)/gu;
const TODO_BUILTIN = new Set(["tasks", "flagged email"]);
const TODO_TITLE = "Lists from Microsoft To Do";
