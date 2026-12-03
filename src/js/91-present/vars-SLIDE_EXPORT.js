/* Save as Impress file (#543): the deck is laid out at 1920×1080 in a frame
   no one sees, each slide once per click, and read as boxes, words, drawings
   and pictures. GroupToDo-Exporter.html, next to this page, writes the .odp
   or the .pptx. */
const EXPORTER_PAGE = "GroupToDo-Exporter.html";
const SLIDE_EXPORT_W = 1920, SLIDE_EXPORT_H = 1080;
// A picture is kept at about twice the size it is shown, never bigger than it is, at most this long.
const SLIDE_EXPORT_PIC_MAX = 3840;
// Fonts a computer picks for itself: the file names Noto Sans instead, which it carries.
const SLIDE_EXPORT_OWN_FONTS = /^(system-ui|-apple-system|blinkmacsystemfont|segoe ui|sans-serif|serif|ui-sans-serif|roboto|helvetica neue|arial|helvetica|inherit|initial)$/i;
