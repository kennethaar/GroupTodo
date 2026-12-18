/* Bring notes from another app (#458, #540): each app the importer reads.
   out: how to get the notes out of it, when it needs an export first.
   pick: what to choose in the importer. The importer is a page of its own,
   GroupToDo-Importer.html, next to this one. */
const IMPORTER_PAGE = "GroupToDo-Importer.html";
const IMPORT_APPS = [
  // #576: no files at all; the list email is pasted in.
  {name: "Microsoft To Do", hint: "Email yourself the list, then paste it", paste: true},
  {name: "Obsidian", hint: "A vault folder", pick: "your Obsidian vault folder"},
  {name: "Logseq", hint: "A graph folder", pick: "your Logseq folder, the one with pages and journals in it"},
  {name: "WorkFlowy", hint: "Export as OPML", out: "In WorkFlowy: Export all, as OPML, into a new empty folder.", pick: "that folder"},
  {name: "Dynalist", hint: "Export as OPML", out: "In Dynalist: export your documents as OPML files into one folder.", pick: "that folder"},
  {name: "Markdown files", hint: "Any folder of .md", pick: "the folder with your .md files"},
];
const IMPORT_STAGES = ["Get them out", "Convert", "Open here"];
