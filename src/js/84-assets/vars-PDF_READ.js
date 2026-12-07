/* PDF highlights (#547). Annotate opens the PDF in GroupToDo-PdfRead.html, a
   tab of its own beside the app, where pdf.js draws it (as Search reads PDFs
   in GroupToDo-PdfText.html, #546). Text marked there comes back as a line
   under the PDF's line; the PDF itself is never changed. The app's
   Content-Security-Policy stays as it is. */
const PDF_READ_PAGE_NAME = "GroupToDo-PdfRead.html";
let PDF_READ_PAGE = PDF_READ_PAGE_NAME;
// The one tab, what it was asked to show, and whether it has said it is ready.
const PDF_READ = {w: null, ctx: null, ready: false, shown: "", heard: false, wait: 0};
// What the tab found, this session: line id -> page, and the ids it could not find.
const PDF_HL_AT = new Map();
const PDF_HL_MISS = new Set();
