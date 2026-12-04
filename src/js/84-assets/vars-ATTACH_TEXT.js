/* Search inside attached files (#546). A file's words are read once and kept
   beside it, in assets/.text/<its name>.txt: a folder every file list skips,
   and that syncs with the rest of the vault. ATTACH_TEXT holds the words read
   in so far, "area|assets/x.pdf" -> text. */
const ATTACH_TEXT = new Map();
// Enough for a long report; a book is searched by its first pages.
const ATTACH_TEXT_MAX = 200000;
// Files whose words can be read. A picture or a scan has none.
const ATTACH_TEXT_RE = /\.(txt|md|markdown|csv|tsv|json|log|docx|odt|odp|ods|pptx|xlsx|pdf)$/i;
/* pdf.js is the one reader the browser lacks. It runs in a page of its own
   beside this one, GroupToDo-PdfText.html, opened in a tab from Search › Read
   them, as the Exporter is: a browser lets a tab open only from a click, so
   PDFs not read yet wait in ATTACH_PDF_WAIT, "area|asset" -> where it is. */
const PDF_TEXT_PAGE_NAME = "GroupToDo-PdfText.html";
let PDF_TEXT_PAGE = PDF_TEXT_PAGE_NAME;
const ATTACH_PDF_WAIT = new Map();
let ATTACH_TEXT_RUN = null;
