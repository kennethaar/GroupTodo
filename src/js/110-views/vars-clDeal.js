// An answered line is written down on its day page, so it is not asked again (#95).
const clDeal = (path, b) => {
  const page = getPage(path), marks = clLineMarks(page);
  marks.add(clLineMark(b));
  page.props.clarified_lines = [...marks].join(" ");
  touch(path);
};
/* pending: a line whose answer opened a box, known by its words then; skip:
   lines sent to the back of the deck; undos: each answer this session, the
   day page before it, newest last, so Undo that steps back more than one (#365). */
let CL = {pending: null, skip: new Set(), undos: [], aim: 0, allAns: null, editing: null};
